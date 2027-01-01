import { createHash } from 'node:crypto';
import { latestRelease, type Release } from '@/lib/dclm/release';
import { GROUP_URL, https } from '@/lib/dclm/site';
import { createServiceClient } from '@/lib/portal/supabase';

/** DCLM Present: emails the download link through Eaglescroft's Resend domain and records the request in Supabase. */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const json = (status: number, body: object) => Response.json(body, { status });
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const hash = (s: string) => createHash('sha256').update(`dclm|${s}`).digest('hex').slice(0, 32);

function db() {
  try {
    return createServiceClient();
  } catch {
    return null;
  }
}

/** More than 5 requests from one visitor in 10 minutes is refused. Shared across servers through Supabase. */
async function tooMany(sb: ReturnType<typeof db>, ipHash: string) {
  if (!sb) return false;
  const since = new Date(Date.now() - 10 * 60_000).toISOString();
  const { count, error } = await sb.from('dclm_present_requests').select('id', { count: 'exact', head: true }).eq('ip_hash', ipHash).gte('created_at', since);
  if (error) {
    console.error('DCLM Present rate check failed:', error.message);
    return false;
  }
  return (count ?? 0) >= 5;
}

const resend = (path: string, key: string, body: object, extra: Record<string, string> = {}) =>
  fetch(`https://api.resend.com${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...extra },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(12_000),
  });

function letter({ url: link, version: VERSION, size: SIZE }: Release) {
  const steps = [
    'Open the link on a Windows 10 or 11 computer.',
    'Double-click the file. If Windows shows a blue warning, press "More info", then "Run anyway".',
    'Test it with your projector or vMix before the service.',
  ];
  const text = [`Here is your download link for DCLM Present ${VERSION} (${SIZE}):`, link, '', ...steps.map((s, i) => `${i + 1}. ${s}`), ...(GROUP_URL ? ['', 'Join the WhatsApp group for new templates, updates and help:', GROUP_URL] : []), '', 'You got this email because someone entered this address on the DCLM Present website. If it was not you, ignore it.', 'How we use your address: https://www.eaglescroft.com.ng/dclmpresents/privacy'].join('\n');
  const btn = (href: string, label: string, bg: string) => `<p style="margin:0 0 20px"><a href="${esc(href)}" style="display:inline-block;background:${bg};color:#fff;text-decoration:none;font-weight:bold;padding:14px 24px;border-radius:8px">${label}</a></p>`;
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#E9EFF4;padding:24px;font-family:Arial,Helvetica,sans-serif;color:#0A1A26;font-size:16px;line-height:1.5"><div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;padding:32px"><h1 style="font-size:24px;line-height:1.2;margin:0 0 12px">Your DCLM Present download</h1><p style="margin:0 0 20px">Version ${VERSION}, ${SIZE}, for Windows 10 and 11.</p>${btn(link, 'Download DCLM Present', '#8F0214')}<ol style="padding-left:20px;margin:0 0 24px">${steps.map((s) => `<li style="margin-bottom:8px">${esc(s)}</li>`).join('')}</ol>${GROUP_URL ? `<p style="margin:0 0 12px">Join the group for new templates, updates and help.</p>${btn(GROUP_URL, 'Join the WhatsApp group', '#0B6B3A')}` : ''}<p style="font-size:13px;color:#4A5B68;margin:0">You got this email because someone entered this address on the DCLM Present website. If it was not you, ignore it. <a href="https://www.eaglescroft.com.ng/dclmpresents/privacy" style="color:#4A5B68">How we use your address</a>.</p></div></body></html>`;
  return { text, html };
}

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'local';
  const ipHash = hash(ip);
  const sb = db();
  if (await tooMany(sb, ipHash)) return json(429, { error: 'Too many tries. Wait ten minutes, then try again.' });

  const body = (await req.json().catch(() => null)) as { email?: unknown; updates?: unknown; website?: unknown } | null;
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (email.length > 200 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(email)) return json(400, { error: 'Enter a full email address, such as name@example.com.' });
  if (body?.website) return json(200, { ok: true }); // a robot filled in the hidden field

  const key = process.env.RESEND_API_KEY;
  const from = process.env.DCLM_MAIL_FROM || 'DCLM Present <dclmpresent@eaglescroft.com.ng>';
  // DCLM_DOWNLOAD_URL in Vercel pins a link by hand; otherwise the newest GitHub release is used.
  const release = await latestRelease();
  const link = https(process.env.DCLM_DOWNLOAD_URL || release.url);
  if (!key || !link) {
    console.error('DCLM Present download email is not set up. Fill in RESEND_API_KEY and DCLM_DOWNLOAD_URL.');
    return json(503, { error: 'Email downloads are not switched on yet. Please check back soon.' });
  }

  // Record the request first, so the rate limit counts it even if sending fails.
  const row = sb
    ? await sb.from('dclm_present_requests').insert({ email, wants_updates: body?.updates === true, ip_hash: ipHash }).select('id').single()
    : null;
  if (row?.error) console.error('DCLM Present request not saved:', row.error.message);

  // The same address within five minutes gets one email, even after a double press.
  const id = createHash('sha256').update(`${email}|${Math.floor(Date.now() / 300_000)}`).digest('hex').slice(0, 40);
  try {
    const r = await resend('/emails', key, { from, to: [email], subject: 'Your DCLM Present download link', ...letter({ ...release, url: link }), tags: [{ name: 'site', value: 'dclmpresents' }] }, { 'Idempotency-Key': `dclm-download/${id}` });
    if (!r.ok) {
      console.error('Resend refused the DCLM Present email:', r.status, (await r.text()).slice(0, 300));
      return json(502, { error: 'The link was not sent. Check the address, then try again in a minute.' });
    }
  } catch (e) {
    console.error('Resend could not be reached:', (e as Error).message);
    return json(502, { error: 'The link was not sent. Try again in a minute.' });
  }
  if (sb && row?.data?.id) await sb.from('dclm_present_requests').update({ sent: true }).eq('id', row.data.id);
  return json(200, { ok: true });
}
