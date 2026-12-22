'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

/** The site menu on phones and tablets. Wide screens show the same links in the bar instead. */
export function Menu({ links, group }: { links: [string, string][]; group: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const away = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    addEventListener('keydown', key);
    addEventListener('pointerdown', away);
    addEventListener('focusin', away);
    return () => {
      removeEventListener('keydown', key);
      removeEventListener('pointerdown', away);
      removeEventListener('focusin', away);
    };
  }, [open]);
  return (
    <div className="menu" ref={box}>
      <button ref={button} type="button" className="menu-btn" aria-expanded={open} aria-controls="menu-list" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} /></svg>
      </button>
      <nav id="menu-list" className="menu-list" aria-label="Menu" hidden={!open} onClick={(e) => { if ((e.target as Element).closest('a')) setOpen(false); }}>
        {links.map(([href, name]) => <Link key={href} href={href} aria-current={href === path ? 'page' : undefined}>{name}</Link>)}
        {group && <a href={group} target="_blank" rel="noopener noreferrer">WhatsApp group</a>}
      </nav>
    </div>
  );
}
