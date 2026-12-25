'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MILESTONE } from '@/lib/dclm/milestone';

const KEY = `dp-announcement:${MILESTONE.id}`;

/** The DCLM Present milestone, shown once per browser until the visitor closes it. */
export function MilestonePopup({ group }: { group: string }) {
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let seen: string | null = null;
    try { seen = localStorage.getItem(KEY); } catch {}
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try { localStorage.setItem(KEY, new Date().toISOString()); } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open, close]);

  if (!open) return null;
  return (
    <div className="pop">
      <button type="button" className="pop-back" tabIndex={-1} aria-label="Close announcement" onClick={close} />
      <div className="pop-card" role="dialog" aria-modal="true" aria-labelledby="pop-h" aria-describedby="pop-p">
        <button ref={closeBtn} type="button" className="pop-x" aria-label="Close" onClick={close}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <p className="pop-tag"><Image unoptimized src="/dclmpresents/logo.png" alt="" width={40} height={40} />Thank you</p>
        <h2 id="pop-h"><span>100+</span> churches in just days.</h2>
        <p id="pop-p">{MILESTONE.body}</p>
        <dl className="pop-stats">
          {MILESTONE.stats.map(([v, l]) => <div key={l}><dt className="sr">{l}</dt><dd className="v">{v}</dd><dd>{l}</dd></div>)}
        </dl>
        <p className="pop-cta">
          <Link href="/dclmpresents/download" className="btn btn-light" onClick={close}>Get it free</Link>
          <a href={group} target="_blank" rel="noopener noreferrer" className="btn btn-wa" onClick={close}>Join the WhatsApp community</a>
        </p>
        <button type="button" className="pop-skip" onClick={close}>Continue to the page</button>
      </div>
    </div>
  );
}
