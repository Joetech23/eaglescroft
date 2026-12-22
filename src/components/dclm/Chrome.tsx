import Image from 'next/image';
import Link from 'next/link';

import { GROUP_URL } from '@/lib/dclm/site';

export function Header() {
  return (
    <header className="top">
      <Link href="/dclmpresents" className="brand"><Image src="/dclmpresents/icon.png" alt="" width={36} height={36} />DCLM Present</Link>
      <nav aria-label="Main">
        <Link href="/dclmpresents#service">What it does</Link>
        <Link href="/dclmpresents#voice">Voice</Link>
        <Link href="/dclmpresents/retreat">December Retreat</Link>
        <Link href="/dclmpresents/download" className="btn btn-small">Get it free</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div>
        <p className="foot-name">DCLM Present</p>
        <p>Made by a Deeper Life media worker, for media units in every Deeper Life church.</p>
      </div>
      <nav aria-label="Footer">
        <Link href="/dclmpresents">The app</Link>
        <Link href="/dclmpresents/retreat">December Retreat</Link>
        <Link href="/dclmpresents/download">Download</Link>
        {GROUP_URL && <a href={GROUP_URL} target="_blank" rel="noopener noreferrer">WhatsApp group</a>}
      </nav>
    </footer>
  );
}
