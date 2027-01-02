import Image from 'next/image';
import Link from 'next/link';
import { CONTACT_EMAIL, GROUP_URL } from '@/lib/dclm/site';
import { Menu } from './Menu';

const LINKS: [string, string][] = [['/dclmpresents#service', 'What it does'], ['/dclmpresents#new', 'What is new'], ['/dclmpresents/modules', 'Modules'], ['/dclmpresents/tutorial', 'Tutorial'], ['/dclmpresents/questions', 'Questions'], ['/dclmpresents/feedback', 'Feedback'], ['/dclmpresents#contact', 'Contact']];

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

const COLUMNS: [string, [string, string][]][] = [
  ['The app', [['/dclmpresents', 'Home'], ['/dclmpresents#new', 'What is new'], ['/dclmpresents/modules', 'Modules'], ['/dclmpresents/download', 'Download']]],
  ['Help', [['/dclmpresents/tutorial', 'Tutorial'], ['/dclmpresents/questions', 'Questions and answers'], ['/dclmpresents/feedback', 'Feedback'], ['/dclmpresents#contact', 'Contact']]],
  ['Trust', [['/dclmpresents/privacy', 'Privacy'], ['/dclmpresents/terms', 'Terms of use'], ['/dclmpresents/credits', 'Rights and credits'], ['/dclmpresents/security', 'Security']]],
];

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-who">
        <p className="foot-name">DCLM Present</p>
        <p>Made by a Deeper Life media worker, for media units in every Deeper Life church.</p>
        <p className="foot-contact"><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{GROUP_URL && <a href={GROUP_URL} target="_blank" rel="noopener noreferrer">WhatsApp group</a>}</p>
      </div>
      <nav aria-label="Footer">
        {COLUMNS.map(([name, links]) => (
          <div key={name}>
            <p>{name}</p>
            <ul>{links.map(([href, t]) => <li key={href}><Link href={href}>{t}</Link></li>)}</ul>
          </div>
        ))}
      </nav>
      <p className="foot-small">Provided by Eaglescroft Limited, Lagos, Nigeria. The name and logo of Deeper Christian Life Ministry belong to the ministry. This is not an official website of the ministry. NDI® is a registered trademark of Vizrt NDI AB.</p>
    </footer>
  );
}
