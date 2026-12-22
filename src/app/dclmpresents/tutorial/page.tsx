import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Lesson, Watch } from '@/components/dclm/Lesson';
import { OnThisPage } from '@/components/dclm/OnThisPage';
import { GUIDES, KEYS, PROBLEMS } from '@/lib/dclm/tutorial';

export const metadata: Metadata = {
  title: 'Tutorial for new users',
  description: 'Learn DCLM Present step by step: a 10-minute video and a written guide for Bible verses, hymns, message points, loops, vMix, voice control and the December Retreat.',
};

const PARTS = [{ id: 'video', at: 0, title: 'Welcome' }, ...GUIDES.map(({ id, at, title }) => ({ id, at, title }))];
// Where each number sits on the picture of the main screen, in percent.
const MAP = [[10, 46], [29, 17], [50, 17], [34, 66], [81, 52], [33, 96.5]];
const LINKS = [...GUIDES.map((g) => [g.id, g.title]), ['keys', 'Keyboard keys'], ['problems', 'When something goes wrong']];

function Contents() {
  return <ol>{LINKS.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ol>;
}

export default function Tutorial() {
  return (
    <>
      <section className="tut-hero">
        <div className="hero-text">
          <h1>Learn DCLM Present in ten minutes.</h1>
          <p>Watch the video, or read the steps below it. You do not need any experience. Take one part at a time and try it in the app.</p>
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
                <Watch id={g.id} at={g.at} title={g.title} />
              </div>
              <p className="tut-intro">{g.intro}</p>
              {g.id === 'screen' && (
                <div className="map">
                  <a className="zoom" href="/dclmpresents/tutorial/screen.webp" target="_blank" title="Open the picture full size"><Image unoptimized src="/dclmpresents/tutorial/screen.webp" alt="The main screen of DCLM Present, with its parts numbered to match the list below" width={1920} height={1080} sizes="(max-width: 860px) 100vw, 1000px" className="shot" /></a>
                  {MAP.map(([x, y], i) => <span key={i} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">{i + 1}</span>)}
                </div>
              )}
              <ol className="steps">{g.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
              {g.tips && <ul className="tips" aria-label="Good to know">{g.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>}
              {g.shots?.map((s) => (
                <figure key={s.src}>
                  <a className="zoom" href={`/dclmpresents/tutorial/${s.src}.webp`} target="_blank" title="Open the picture full size"><Image unoptimized src={`/dclmpresents/tutorial/${s.src}.webp`} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 860px) 100vw, 1000px" className="shot" /></a>
                  {s.cap && <figcaption>{s.cap}</figcaption>}
                </figure>
              ))}
              {g.id === 'outputs' && (
                <figure className="tut-phone">
                  <Image unoptimized src="/dclmpresents/shots/remote.webp" alt="The phone remote, with Previous, Take and Next buttons" width={750} height={1340} sizes="260px" className="shot" />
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
            <div className="tut-head"><h2 id="problems-h">When something goes wrong</h2></div>
            <div className="faq">{PROBLEMS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
            <p className="stuck">Still not working? <Link href="/dclmpresents/feedback#problem">Tell us what happened</Link>.</p>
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
