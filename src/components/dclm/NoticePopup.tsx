'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { NOTICE, noticeIsOn } from '@/lib/dclm/notice';
import { CopyCode } from './CopyCode';

const KEY = `dp-announcement:${NOTICE.id}`;

/** Never over the help or the legal pages: who opens those needs the answer at once. */
const PAGES = ['/dclmpresents', '/dclmpresents/tutorial'];

/** The DCLM Present notice, shown once per browser until the visitor closes it. */
export function NoticePopup() {
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const here = PAGES.includes(usePathname() ?? '');

  useEffect(() => {
    if (!here || !noticeIsOn()) return;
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
        <Image unoptimized className="pop-pic" src={NOTICE.picture} alt="" width={1600} height={900} />
        <p className="pop-tag">{NOTICE.tag}</p>
        <h2 id="pop-h">{NOTICE.title}</h2>
        <p id="pop-p">{NOTICE.body}</p>
        <CopyCode code={NOTICE.code} />
        <p className="pop-how">{NOTICE.how}</p>
        <p className="pop-cta">
          <Link href={NOTICE.link} className="btn btn-light" onClick={close}>See the module</Link>
          <Link href="/dclmpresents/download" className="btn btn-line" onClick={close}>Get the app</Link>
        </p>
        <button type="button" className="pop-skip" onClick={close}>Continue to the page</button>
      </div>
    </div>
  );
}
