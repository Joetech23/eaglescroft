'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { KINDS, LIMITS, check, type Feedback, type Kind } from '@/lib/dclm/feedback';

export function FeedbackForm({ version }: { version: string }) {
  const [kind, setKind] = useState<Kind | ''>('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [bad, setBad] = useState<{ field: keyof Feedback | ''; error: string } | null>(null);
  const [answer, setAnswer] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  // /dclmpresents/feedback#problem opens with "A problem" already chosen.
  useEffect(() => {
    const k = KINDS.find((x) => `#${x.id}` === location.hash);
    if (k) setKind(k.id);
  }, []);
  useEffect(() => { if (state === 'sent') done.current?.focus(); }, [state]);

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const r = check(raw);
    if ('error' in r) {
      setBad(r);
      return form.current?.querySelector<HTMLElement>(`[name="${r.field}"]`)?.focus();
    }
    setState('sending');
    setBad(null);
    try {
      const res = await fetch('/api/dclmpresents/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...r.ok, website: raw.website }) });
      const j = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(j.error || 'Your message was not sent. Try again in a minute.');
      setAnswer(!!r.ok.contact);
      setState('sent');
    } catch (err) {
      setBad({ field: '', error: err instanceof TypeError ? 'No connection. Check your internet and try again.' : (err as Error).message });
      setState('idle');
    }
  };

  if (state === 'sent')
    return (
      <div className="get-done" role="status">
        <h2 ref={done} tabIndex={-1}>Thank you</h2>
        <p>Your message has reached us.{answer ? ' If it needs an answer, we will use the contact you gave.' : ''}</p>
        <button className="link" onClick={() => { setKind(''); setState('idle'); }}>Send another message</button>
      </div>
    );

  const err = (f: keyof Feedback) => bad?.field === f && <p id={`fb-${f}-err`} className="err" role="alert">{bad.error}</p>;
  const aria = (f: keyof Feedback) => ({ id: `fb-${f}`, name: f, 'aria-invalid': bad?.field === f, 'aria-describedby': bad?.field === f ? `fb-${f}-err` : undefined });
  const ask = KINDS.find((k) => k.id === kind)?.ask ?? 'Your message';

  return (
    <div className="get fb">
      <form ref={form} onSubmit={send} noValidate>
        <fieldset aria-describedby={bad?.field === 'kind' ? 'fb-kind-err' : undefined}>
          <legend>What is it about?</legend>
          <div className="fb-kinds">
            {KINDS.map((k) => <label key={k.id}><input type="radio" name="kind" value={k.id} checked={kind === k.id} onChange={() => { setKind(k.id); setBad(null); }} /><span>{k.label}</span></label>)}
          </div>
          {err('kind')}
        </fieldset>
        <div>
          <label htmlFor="fb-message">{ask}</label>
          <textarea {...aria('message')} rows={6} maxLength={LIMITS.message} required />
          {err('message')}
        </div>
        {kind === 'problem' && (
          <div>
            <label htmlFor="fb-version">App version <i>(optional)</i></label>
            <input {...aria('version')} type="text" maxLength={LIMITS.version} placeholder={version} autoComplete="off" />
          </div>
        )}
        <div className="fb-two">
          <div><label htmlFor="fb-name">Your name <i>(optional)</i></label><input {...aria('name')} type="text" autoComplete="name" maxLength={LIMITS.name} /></div>
          <div><label htmlFor="fb-church">Church or location <i>(optional)</i></label><input {...aria('church')} type="text" maxLength={LIMITS.church} /></div>
        </div>
        <div>
          <label htmlFor="fb-contact">Email or WhatsApp number {kind !== 'question' && <i>(optional)</i>}</label>
          <input {...aria('contact')} type="text" autoComplete="email" maxLength={LIMITS.contact} required={kind === 'question'} />
          {err('contact')}
        </div>
        <div className="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {bad && !bad.field && <p className="err" role="alert">{bad.error}</p>}
        <button className="btn btn-red" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send feedback'}</button>
      </form>
      <p className="small">Only the DCLM Present team reads this. We use your contact only to answer you. <a href="/dclmpresents/privacy">Privacy</a>.</p>
    </div>
  );
}
