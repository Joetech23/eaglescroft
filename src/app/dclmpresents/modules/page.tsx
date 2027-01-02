import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CopyCode } from '@/components/dclm/CopyCode';
import { Shot } from '@/components/dclm/Shot';
import { MODULES, modulePicture, type Module } from '@/lib/dclm/modules';

const description = 'Programmes for DCLM Present that are ready to open: the design, the order of service, the hymns and the countdown, from one short code.';
export const metadata: Metadata = {
  title: 'Modules', description,
  openGraph: { title: 'Modules for DCLM Present', description, url: '/dclmpresents/modules', images: [{ url: '/dclmpresents/modules/pictures/share.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Modules for DCLM Present', description, images: ['/dclmpresents/modules/pictures/share.jpg'] },
};

function Card({ m, first }: { m: Module; first?: boolean }) {
  return (
    <article className="mod" id={m.id} aria-labelledby={`${m.id}-h`}>
      <div className="mod-pics">
        <div className="screen"><Image unoptimized src={modulePicture(m.title)} alt={m.alt} width={1600} height={900} loading={first ? 'eager' : 'lazy'} /></div>
        <ul>{m.screens.map(([src, alt]) => <li key={src} className="screen"><Image unoptimized src={modulePicture(src)} alt={alt} width={800} height={450} loading="lazy" /></li>)}</ul>
      </div>
      <div>
        <p className="when">{m.dates}</p>
        <h3 id={`${m.id}-h`}>{m.name}</h3>
        <p>{m.text}</p>
        <CopyCode code={m.code} />
        <ul className="mod-in">{m.inside.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="mod-file"><a href={m.url} download>Download the file</a> ({m.size}) if the code does not work for you.</p>
        <p className="mod-file">Version {m.version}, published on {m.published}. Needs DCLM Present 0.21.4 or newer.</p>
      </div>
    </article>
  );
}

export default function Page() {
  const [newest, ...older] = MODULES;
  return (
    <div className="mods">
      <section className="tut-hero">
        <h1>Modules</h1>
        <p>A module is a whole programme, ready to open in DCLM Present: its design, order of service, hymns and countdown. Type its code in the app and your screens are set.</p>
      </section>

      <section className="mods-now" aria-labelledby="now-h">
        <h2 id="now-h">The newest module</h2>
        <Card m={newest} first />
      </section>

      <section className="mods-how" id="how" aria-labelledby="how-h">
        <div>
          <h2 id="how-h">How to open one</h2>
          <ol className="steps">
            <li>Open DCLM Present with the internet on, and keep the projector screen clear.</li>
            <li>Open <b>Tools</b>, then <b>Modules</b>. Or press <kbd>F9</kbd>.</li>
            <li>Type the code and press <b>Open</b>. On slow internet, give it a few minutes.</li>
            <li>Choose <b>Adult</b> or <b>Campus</b>, then press <b>Use what is ticked</b>.</li>
          </ol>
          <p className="mods-keep">Your own order of service is kept. After the programme, press <b>Turn it off</b> in Modules and your normal look comes back. Once a module is on your computer, it works without internet.</p>
          <p className="mods-keep">No app yet? <Link href="/dclmpresents/download">Get it free</Link>. Stuck? See <Link href="/dclmpresents/questions#module">questions about modules</Link>.</p>
        </div>
        <Shot src="modules-open" w={944} h={554} alt="The Modules page of the app: the box for a link or a code with the Open button, and the Covenant Sunday Services module under it with Adult and Campus to choose from" />
      </section>

      <section className="mods-old" aria-labelledby="old-h">
        <h2 id="old-h">Earlier modules</h2>
        {older.map((m) => <Card key={m.id} m={m} />)}
      </section>
    </div>
  );
}
