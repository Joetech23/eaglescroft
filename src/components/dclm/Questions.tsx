'use client';
import { useEffect, useMemo, useState } from 'react';
import { MOST_ASKED, QUESTIONS, type Answer } from '@/lib/dclm/questions';
import { plain, rich } from '@/lib/dclm/rich';
import { OnThisPage } from './OnThisPage';

const words = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '').split(/[^a-z0-9]+/).filter(Boolean);
/** All the words of an answer, for the search box. */
const index = new Map(QUESTIONS.flatMap((g) => g.items.map((a) => [a.id, words([g.title, a.q, a.say, ...(a.steps ?? []), a.then, a.also].filter(Boolean).map((t) => plain(t as string)).join(' ')).join(' ')] as const)));
const SKIP = new Set('a an the is are do does i my me we our it its to of on in for and or how what why can cant not no when with this that you your be'.split(' '));
const byId = new Map(QUESTIONS.flatMap((g) => g.items.map((a) => [a.id, a] as const)));
const LINKS = QUESTIONS.map((g) => [g.id, g.title]);

function One({ a }: { a: Answer }) {
  const [said, setSaid] = useState('');
  const copy = async () => {
    const link = `${location.origin}/dclmpresents/questions#${a.id}`;
    try {
      await navigator.clipboard.writeText(link);
      setSaid('Link copied');
    } catch {
      setSaid(link);
    }
  };
  return (
    <details id={a.id}>
      <summary>{a.q}</summary>
      <div className="ans">
        {a.say && <p>{rich(a.say)}</p>}
        {a.steps && (a.steps.length > 1 ? <ol>{a.steps.map((s) => <li key={s}>{rich(s)}</li>)}</ol> : <p>{rich(a.steps[0])}</p>)}
        {a.then && <p>{rich(a.then)}</p>}
        <p className="ans-copy"><button type="button" onClick={copy}>Copy the link to this answer</button> <span role="status">{said}</span></p>
      </div>
    </details>
  );
}

/** Opens the answer named in the address, and takes the reader to it. */
function open(id: string) {
  const el = document.getElementById(id);
  if (!(el instanceof HTMLDetailsElement)) return;
  el.open = true;
  requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
}

export function Questions() {
  const [q, setQ] = useState('');
  const asked = useMemo(() => words(q).filter((w) => !SKIP.has(w)), [q]);
  const groups = useMemo(() => {
    if (!asked.length) return QUESTIONS;
    const has = (a: Answer) => { const t = ` ${index.get(a.id)}`; return asked.every((w) => t.includes(` ${w}`)); };
    return QUESTIONS.map((g) => ({ ...g, items: g.items.filter(has) })).filter((g) => g.items.length);
  }, [asked]);
  const found = groups.reduce((n, g) => n + g.items.length, 0);

  useEffect(() => {
    const go = () => { if (location.hash) { setQ(''); setTimeout(() => open(decodeURIComponent(location.hash.slice(1))), 0); } };
    go();
    addEventListener('hashchange', go);
    return () => removeEventListener('hashchange', go);
  }, []);

  return (
    <>
      <section className="ask">
        <h1>Questions and answers</h1>
        <p>What media workers ask us most, and what to do when something goes wrong.</p>
        <form role="search" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); document.getElementById('answers')?.scrollIntoView({ block: 'start' }); }}>
          <label htmlFor="ask-q">What do you need help with?</label>
          <input id="ask-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="projector, no sound, blue warning…" autoComplete="off" enterKeyHint="search" />
        </form>
        <p className="ask-found" role="status">{asked.length ? (found === 1 ? '1 answer' : `${found} answers`) : ''}</p>
        {!asked.length && (
          <div className="ask-most">
            <p>Asked most</p>
            <ul>{MOST_ASKED.map((id) => <li key={id}><a href={`#${id}`} onClick={() => open(id)}>{byId.get(id)?.q}</a></li>)}</ul>
          </div>
        )}
      </section>

      <div className="tut qa" id="answers">
        <nav className="tut-nav" aria-label="On this page"><p>On this page</p><ol>{LINKS.map(([id, t]) => <li key={id}><a href={`#${id}`} onClick={() => setQ('')}>{t}</a></li>)}</ol></nav>
        {!asked.length && <OnThisPage links={LINKS} />}
        <div className="tut-body">
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`}>
              <div className="tut-head">
                <h2 id={`${g.id}-h`}>{g.title}</h2>
                {g.lesson && <a className="watch" href={`/dclmpresents/tutorial#${g.lesson}`}>See it in the tutorial</a>}
              </div>
              <div className="faq">{g.items.map((a) => <One key={a.id} a={a} />)}</div>
            </section>
          ))}
          {!found && (
            <section className="none">
              <h2>No answer with those words yet</h2>
              <p className="tut-intro">Try one word, such as “projector” or “sound”. Or ask us, and we will add the answer here.</p>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
