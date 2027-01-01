'use client';
import { useRef, useState, type FormEvent } from 'react';

export function GetForm({ whatsapp, group }: { whatsapp: string; group: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const [to, setTo] = useState('');
  const field = useRef<HTMLInputElement>(null);

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get('email') ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Enter a full email address, such as name@example.com.');
      return field.current?.focus();
    }
    setState('sending');
    setError('');
    try {
      const r = await fetch('/api/dclmpresents/download', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, updates: f.get('updates') === 'on', website: f.get('website') }) });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) throw new Error(j.error || 'The link was not sent. Try again in a minute.');
      setTo(email);
      setState('sent');
    } catch (err) {
      setError(err instanceof TypeError ? 'No connection. Check your internet and try again.' : (err as Error).message);
      setState('idle');
    }
  };

  if (state === 'sent')
    return (
      <div className="get-done" role="status">
        <h2>Check your email</h2>
        <p>The download link is on its way to <b>{to}</b>. If it is not there in a few minutes, look in Spam or Promotions.</p>
        {group && <><p>Join the WhatsApp group for new templates, updates and help.</p><a className="btn btn-wa" href={group} target="_blank" rel="noopener noreferrer">Join the WhatsApp group</a></>}
        <button className="link" onClick={() => setState('idle')}>Use a different email</button>
      </div>
    );

  return (
    <div className="get">
      <form onSubmit={send} noValidate>
        <label htmlFor="email">Your email</label>
        <input ref={field} id="email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={200} aria-invalid={!!error} aria-describedby={error ? 'get-err' : undefined} required />
        <div className="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {error && <p id="get-err" className="err" role="alert">{error}</p>}
        <label className="tick"><input type="checkbox" name="updates" /> Email me when new templates and updates are ready</label>
        <button className="btn btn-red" disabled={state === 'sending'}>{state === 'sending' ? 'Sending the link…' : 'Email me the link'}</button>
      </form>
      {whatsapp && (
        <div className="get-wa">
          <p>Prefer WhatsApp? Send us the message that opens, and we will reply with the link.</p>
          <a className="btn btn-wa" href={whatsapp} target="_blank" rel="noopener noreferrer">Get the link on WhatsApp</a>
        </div>
      )}
      <p className="small">We use your email to send this link. You get updates only if you tick the box. <a href="/dclmpresents/privacy">Privacy</a> and <a href="/dclmpresents/terms">terms</a>.</p>
    </div>
  );
}
