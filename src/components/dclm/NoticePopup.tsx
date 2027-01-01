'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { NOTICE } from '@/lib/dclm/notice';

const KEY = `dp-announcement:${NOTICE.id}`;

/** Never over the help or the legal pages: who opens those needs the answer at once. */
const PAGES = ['/dclmpresents', '/dclmpresents/tutorial'];

/** The DCLM Present notice, shown once per browser until the visitor closes it. */
export function NoticePopup() {
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const here = PAGES.includes(usePathname() ?? '');

  useEffect(() => {
    if (!here) return;
    let seen: string | null = null;
    try { seen = localStorage.getItem(KEY); } catch {}
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, [here]);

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

  if (!open || !here) return null;
  return (
    <div className="pop">
      <button type="button" className="pop-back" tabIndex={-1} aria-label="Close announcement" onClick={close} />
      <div className="pop-card" role="dialog" aria-modal="true" aria-labelledby="pop-h" aria-describedby="pop-p">
        <button ref={closeBtn} type="button" className="pop-x" aria-label="Close" onClick={close}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <p className="pop-tag"><Image unoptimized src="/dclmpresents/logo.png" alt="" width={40} height={40} />{NOTICE.tag}</p>
        <h2 id="pop-h"><span>{NOTICE.count}</span> {NOTICE.title}</h2>
        <p id="pop-p">{NOTICE.body}</p>
        <ul className="pop-steps">
          {NOTICE.steps.map(([t, d]) => <li key={t}><strong>{t}</strong>{d}</li>)}
        </ul>
        <p className="pop-cta">
          <Link href="/dclmpresents/#new" className="btn btn-light" onClick={close}>See what is new</Link>
          <Link href="/dclmpresents/questions" className="btn btn-line" onClick={close}>Questions and answers</Link>
        </p>
        <button type="button" className="pop-skip" onClick={close}>Continue to the page</button>
      </div>
    </div>
  );
}
