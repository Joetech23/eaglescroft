import { createHash } from 'node:crypto';
import { check, feedbackLetter, replyEmail } from '@/lib/dclm/feedback';
import { createServiceClient } from '@/lib/portal/supabase';
import { siteConfig } from '@/lib/site';

/** DCLM Present feedback: saved in Supabase and emailed to the team. One of the two is enough to accept it. */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const json = (status: number, body: object) => Response.json(body, { status });

function db() {
  try {
    return createServiceClient();
  } catch {
    return null;
  }
}

/** Second brake, per server, for when the database cannot be asked. */
const seen = new Map<string, number[]>();
function tooManyHere(who: string) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const hits = (seen.get(who) ?? []).filter((t) => now - t < 10 * 60_000);
  hits.push(now);
  seen.set(who, hits);
  return hits.length > 5;
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const r = check(body ?? {});
  if ('error' in r) return json(400, { error: r.error });
  if (body?.website) return json(200, { ok: true }); // a robot filled in the hidden field
  const f = r.ok;

  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'local';
  const ip_hash = createHash('sha256').update(`dclm|${ip}`).digest('hex').slice(0, 32);
  const sb = db();
  let many = tooManyHere(ip_hash);
  if (sb && !many) {
    const since = new Date(Date.now() - 10 * 60_000).toISOString();
    const { count } = await sb.from('dclm_present_feedback').select('id', { count: 'exact', head: true }).eq('ip_hash', ip_hash).gte('created_at', since);
    many = (count ?? 0) >= 5;
  }
  if (many) return json(429, { error: 'Too many messages. Wait ten minutes, then try again.' });

  const save = async () => {
    if (!sb) return false;
    const { error } = await sb.from('dclm_present_feedback').insert({ kind: f.kind, message: f.message, name: f.name || null, church: f.church || null, contact: f.contact || null, app_version: f.version || null, ip_hash });
    if (error) console.error('DCLM Present feedback not saved:', error.message);
    return !error;
  };
  const mail = async () => {
    const key = process.env.RESEND_API_KEY;
    if (!key) return false;
    const reply = replyEmail(f.contact);
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.DCLM_MAIL_FROM || 'DCLM Present <dclmpresent@eaglescroft.com.ng>',
          to: (process.env.DCLM_FEEDBACK_TO || siteConfig.email).split(',').map((s) => s.trim()),
          ...(reply ? { reply_to: reply } : {}),
          ...feedbackLetter(f),
          tags: [{ name: 'site', value: 'dclmpresents' }],
        }),
        signal: AbortSignal.timeout(12_000),
      });
      if (!res.ok) console.error('Resend refused the DCLM Present feedback:', res.status, (await res.text()).slice(0, 300));
      return res.ok;
    } catch (e) {
      console.error('Resend could not be reached:', (e as Error).message);
      return false;
    }
  };
  const [saved, mailed] = await Promise.all([save().catch(() => false), mail()]);
  return saved || mailed ? json(200, { ok: true }) : json(502, { error: 'Your message was not sent. Try again in a minute.' });
}
