import Image from 'next/image';
import Link from 'next/link';
import { CONTACT_EMAIL, GROUP_URL } from '@/lib/dclm/site';
import { Menu } from './Menu';

const LINKS: [string, string][] = [['/dclmpresents#service', 'What it does'], ['/dclmpresents#voice', 'Voice'], ['/dclmpresents/retreat', 'December Retreat'], ['/dclmpresents/tutorial', 'Tutorial'], ['/dclmpresents/feedback', 'Feedback'], ['/dclmpresents#contact', 'Contact']];

export function Header() {
  return (
    <header className="top">
      <Link href="/dclmpresents" className="brand"><Image unoptimized src="/dclmpresents/logo.png" alt="" width={36} height={36} />DCLM Present</Link>
      <nav aria-label="Main">
        {LINKS.map(([href, name]) => <Link key={href} href={href}>{name}</Link>)}
        <Link href="/dclmpresents/download" className="btn btn-small">Get it free</Link>
      </nav>
      <Menu links={[['/dclmpresents', 'Home'], ...LINKS, ['/dclmpresents/download', 'Get it free']]} group={GROUP_URL} />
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
        <Link href="/dclmpresents/tutorial">Tutorial</Link>
        <Link href="/dclmpresents/download">Download</Link>
        <Link href="/dclmpresents/feedback">Feedback</Link>
        <Link href="/dclmpresents#contact">Contact</Link>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        {GROUP_URL && <a href={GROUP_URL} target="_blank" rel="noopener noreferrer">WhatsApp group</a>}
      </nav>
    </footer>
  );
}
