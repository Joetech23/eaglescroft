'use client';
import { useCallback, useState } from 'react';

const SCREENS = [
  { id: 'title', name: 'Title' },
  { id: 'countdown', name: 'Countdown' },
  { id: 'hymn', name: 'Hymn' },
  { id: 'verse', name: 'Bible verse' },
  { id: 'point', name: 'Message point' },
] as const;
const THEMES = [
  { id: 'open-door', name: 'Open Door' },
  { id: 'open-book', name: 'Open Book' },
  { id: 'still-waters', name: 'Still Waters' },
  { id: 'dclm', name: 'DCLM' },
  { id: 'old-paths', name: 'Old Paths' },
] as const;
type Shown = { screen: number; theme: number; line: 'adult' | 'campus' };
const src = (s: Shown) => `/dclmpresents/looks/${THEMES[s.theme].id}-${s.line}-${SCREENS[s.screen].id}.webp`;
const label = (s: Shown) => `${SCREENS[s.screen].name}, ${THEMES[s.theme].name} theme, ${s.line === 'adult' ? 'Adult' : 'Campus'}`;
const same = (a: Shown, b: Shown) => a.screen === b.screen && a.theme === b.theme && a.line === b.line;

/** The app's own gesture, on the page: choose a screen and a theme for Preview, press Take, and it goes on air. The pictures are from the app itself. */
export function Switcher() {
  const [next, setNext] = useState<Shown>({ screen: 1, theme: 1, line: 'adult' });
  const [air, setAir] = useState<Shown>({ screen: 3, theme: 0, line: 'adult' });
  const [before, setBefore] = useState<Shown | null>(null);
  const take = useCallback(() => {
    setBefore(air);
    setAir(next);
    setNext({ ...next, screen: (next.screen + 1) % SCREENS.length });
  }, [air, next]);
  const pick = (part: Partial<Shown>) => setNext({ ...next, ...part });
  return (
    <div className="switcher">
      <div className="mon mon-pvw">
        <p><span className="dot dot-blue" />Preview<em>{SCREENS[next.screen].name}</em></p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div className="screen"><img src={src(next)} alt={`Preview: ${label(next)}`} width={1120} height={630} /></div>
      </div>
      <button type="button" className="take" onClick={take} disabled={same(air, next)}>Take</button>
      <div className="mon mon-pgm">
        <p><span className="dot dot-red" />Program<em>What the church sees</em></p>
        <div className="screen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {before && <img src={src(before)} alt="" width={1120} height={630} />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={src(air)} className={before ? 'wipe' : ''} src={src(air)} alt={`On air: ${label(air)}`} width={1120} height={630} />
        </div>
      </div>
      <div className="cues" role="group" aria-label="Choose a screen for Preview">
        {SCREENS.map((c, i) => (
          <button type="button" key={c.id} className={i === next.screen ? 'cued' : ''} aria-pressed={i === next.screen} onClick={() => pick({ screen: i })}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src({ ...next, screen: i })} alt="" width={1120} height={630} />
            <span>{c.name}</span>
          </button>
        ))}
      </div>
      <div className="themes">
        <div className="line" role="group" aria-label="Adult or Campus">
          {(['adult', 'campus'] as const).map((l) => <button type="button" key={l} aria-pressed={next.line === l} onClick={() => pick({ line: l })}>{l === 'adult' ? 'Adult' : 'Campus'}</button>)}
        </div>
        <div className="names" role="group" aria-label="Choose a theme">
          {THEMES.map((t, i) => <button type="button" key={t.id} aria-pressed={next.theme === i} onClick={() => pick({ theme: i })}>{t.name}</button>)}
        </div>
      </div>
      <p className="sr" aria-live="polite">{before ? `${label(air)} is on air` : ''}</p>
    </div>
  );
}
