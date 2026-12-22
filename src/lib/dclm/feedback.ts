/** Shared by the feedback form and the route that receives it. */
export const KINDS = [
  { id: 'praise', label: 'It went well', ask: 'What went well?' },
  { id: 'problem', label: 'A problem', ask: 'What happened, and what were you doing just before?' },
  { id: 'idea', label: 'An idea', ask: 'What would you like the app to do?' },
  { id: 'question', label: 'A question', ask: 'What would you like to know?' },
] as const;
export type Kind = (typeof KINDS)[number]['id'];
export const LIMITS = { message: 3000, name: 80, church: 120, contact: 200, version: 20 };

export type Feedback = { kind: Kind; message: string; name: string; church: string; contact: string; version: string };

const isEmail = (s: string) => /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(s);
const isPhone = (s: string) => /^\+?[\d\s()-]+$/.test(s) && s.replace(/\D/g, '').length >= 8 && s.replace(/\D/g, '').length <= 15;
export const replyEmail = (contact: string) => (isEmail(contact) ? contact : '');

/** Returns the clean feedback, or the field to fix and what to say about it. */
export function check(raw: Record<string, unknown>): { ok: Feedback } | { field: keyof Feedback; error: string } {
  const text = (k: keyof typeof LIMITS) => (typeof raw[k] === 'string' ? (raw[k] as string).replace(/\r\n/g, '\n').trim() : '');
  const kind = KINDS.find((k) => k.id === raw.kind)?.id;
  if (!kind) return { field: 'kind', error: 'Choose what your message is about.' };
  const f: Feedback = { kind, message: text('message'), name: text('name'), church: text('church'), contact: text('contact'), version: kind === 'problem' ? text('version') : '' };
  if (f.message.length < 5) return { field: 'message', error: 'Write a few words so we understand.' };
  for (const k of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) if (f[k].length > LIMITS[k]) return { field: k, error: `This is too long. Use ${LIMITS[k]} letters or fewer.` };
  if (f.contact && !isEmail(f.contact) && !isPhone(f.contact)) return { field: 'contact', error: 'Enter a full email address or a phone number.' };
  if (kind === 'question' && !f.contact) return { field: 'contact', error: 'Add your email or WhatsApp number so we can answer you.' };
  return { ok: f };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** The email the team receives. */
export function feedbackLetter(f: Feedback) {
  const label = KINDS.find((k) => k.id === f.kind)!.label;
  const one = (s: string) => s.replace(/\s+/g, ' ');
  const who = one([f.name, f.church].filter(Boolean).join(', ')) || 'Someone';
  const rows = [['Name', f.name], ['Church', f.church], ['Contact', f.contact], ['App version', f.version]].filter(([, v]) => v).map(([k, v]) => [k, one(v)]);
  const subject = `DCLM Present feedback: ${label} (${who.slice(0, 80)})`;
  const text = [label, '', f.message, '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n');
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#E9EFF4;padding:24px;font-family:Arial,Helvetica,sans-serif;color:#0A1A26;font-size:16px;line-height:1.5"><div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;padding:32px"><h1 style="font-size:22px;line-height:1.2;margin:0 0 16px">${label}</h1><p style="margin:0 0 24px;white-space:pre-wrap">${esc(f.message)}</p>${rows.map(([k, v]) => `<p style="margin:0 0 6px"><b>${k}:</b> ${esc(v)}</p>`).join('')}<p style="font-size:13px;color:#4A5B68;margin:24px 0 0">Sent from the feedback form on the DCLM Present website.${replyEmail(f.contact) ? ' Press Reply to answer this person.' : ''}</p></div></body></html>`;
  return { subject, text, html };
}
