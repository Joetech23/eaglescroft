import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Lesson, Watch } from '@/components/dclm/Lesson';
import { OnThisPage } from '@/components/dclm/OnThisPage';
import { GUIDES, KEYS } from '@/lib/dclm/tutorial';

export const metadata: Metadata = {
  title: 'Tutorial for new users',
  description: 'Learn DCLM Present step by step: an 8-minute video and a written guide for Bible verses, hymns, message points, countdowns, cameras, recording, vMix and voice.',
};

const PARTS = [{ id: 'video', at: 0, title: 'Welcome' }, ...GUIDES.flatMap(({ id, at, title }) => (at === undefined ? [] : [{ id, at, title }]))];
// Where each number sits on the picture of the main screen, in percent.
const MAP = [[8, 60], [19, 27.5], [51.5, 27.5], [45, 88], [85, 64], [61.5, 91.5]];
const LINKS = [...GUIDES.map((g) => [g.id, g.title]), ['keys', 'Keyboard keys'], ['problems', 'Questions and problems']];

function Contents() {
  return <ol>{LINKS.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ol>;
}

export default function Tutorial() {
  return (
    <>
      <section className="tut-hero">
        <div className="hero-text">
          <h1>Learn DCLM Present in eight minutes.</h1>
          <div>
            <p>Watch the video, or read the steps below it. You do not need any experience. Take one part at a time and try it in the app.</p>
            <p className="small-note">The video shows an earlier version, so some buttons look different. The steps and pictures below are for 0.21.4.</p>
          </div>
        </div>
        <Lesson parts={PARTS} />
      </section>

      <div className="tut">
        <nav className="tut-nav" aria-label="On this page"><p>On this page</p><Contents /></nav>
        <OnThisPage links={LINKS} />

        <div className="tut-body">
          {GUIDES.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`}>
              <div className="tut-head">
                <h2 id={`${g.id}-h`}>{g.title}</h2>
                {g.at !== undefined && <Watch id={g.id} at={g.at} title={g.title} />}
              </div>
              <p className="tut-intro">{g.intro}</p>
              {g.id === 'screen' && (
                <div className="map">
                  <a className="zoom" href="/dclmpresents/app/full.webp" target="_blank" title="Open the picture full size"><Image unoptimized src="/dclmpresents/app/full.webp" alt="The main screen of DCLM Present, with its parts numbered to match the list below" width={1600} height={900} sizes="(max-width: 860px) 100vw, 1000px" className="shot" /></a>
                  {MAP.map(([x, y], i) => <span key={i} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">{i + 1}</span>)}
                </div>
              )}
              <ol className="steps">{g.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
              {g.tips && <ul className="tips" aria-label="Good to know">{g.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>}
              {g.shots?.map((s) => (
                <figure key={s.src}>
                  <a className="zoom" href={`/dclmpresents/app/${s.src}.webp`} target="_blank" title="Open the picture full size"><Image unoptimized src={`/dclmpresents/app/${s.src}.webp`} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 860px) 100vw, 1000px" className="shot" /></a>
                  {s.cap && <figcaption>{s.cap}</figcaption>}
                </figure>
              ))}
              {g.id === 'outputs' && (
                <figure className="tut-phone">
                  <Image unoptimized src="/dclmpresents/app/remote.webp" alt="The phone remote, with Previous, Take and Next buttons" width={780} height={1394} sizes="260px" className="shot" />
                  <figcaption>The remote on a phone</figcaption>
                </figure>
              )}
            </section>
          ))}

          <section id="keys" aria-labelledby="keys-h">
            <div className="tut-head"><h2 id="keys-h">Keyboard keys</h2></div>
            <p className="tut-intro">Press <kbd>?</kbd> in the app to see this list at any time.</p>
            <div className="keys">
              {KEYS.map(([t, rows]) => (
                <div key={t}>
                  <h3>{t}</h3>
                  <dl>{rows.map(([k, v]) => <div key={k}><dt><kbd>{k}</kbd></dt><dd>{v}</dd></div>)}</dl>
                </div>
              ))}
            </div>
          </section>

          <section id="problems" aria-labelledby="problems-h">
            <div className="tut-head"><h2 id="problems-h">Questions and problems</h2></div>
            <p className="tut-intro">Nothing on the projector, no sound, a blue warning, a slow computer: the answers are on one page.</p>
            <p className="cta-row"><Link href="/dclmpresents/questions" className="btn btn-red">Questions and answers</Link></p>
          </section>
        </div>
      </div>

      <section className="free">
        <h2>Now try it yourself.</h2>
        <p>The app is free. Install it on your computer and follow the first part.</p>
        <Link href="/dclmpresents/download" className="btn btn-light">Get it free</Link>
      </section>
    </>
  );
}
