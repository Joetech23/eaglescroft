'use client';
import { useEffect, useRef, useState } from 'react';

/** The contents bar on phones. It stays under the top bar, names the part being read, and closes after a choice. */
export function OnThisPage({ links }: { links: string[][] }) {
  const [now, setNow] = useState('');
  const box = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const look = () => {
      const line = 170; // just below the two bars at the top
      let at = '';
      for (const [id] of links) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) at = id;
      setNow(at);
    };
    const away = (e: Event) => { if (!box.current?.contains(e.target as Node)) box.current?.removeAttribute('open'); };
    look();
    addEventListener('scroll', look, { passive: true });
    addEventListener('pointerdown', away);
    return () => {
      removeEventListener('scroll', look);
      removeEventListener('pointerdown', away);
    };
  }, [links]);
  const title = links.find(([id]) => id === now)?.[1];
  return (
    <details className="tut-menu" ref={box}>
      <summary><span>{title ?? 'On this page'}</span></summary>
      <ol onClick={(e) => { if ((e.target as Element).closest('a')) box.current?.removeAttribute('open'); }}>
        {links.map(([id, t]) => <li key={id}><a href={`#${id}`} aria-current={id === now ? 'true' : undefined}>{t}</a></li>)}
      </ol>
    </details>
  );
}
