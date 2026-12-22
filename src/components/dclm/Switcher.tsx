'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Clip } from './Clip';

const CUES = [
  { id: 'adult-theme', name: 'Theme' },
  { id: 'adult-countdown', name: 'Countdown' },
  { id: 'campus-topic', name: 'Topic' },
  { id: 'adult-scripture', name: 'Bible verse' },
  { id: 'campus-lyrics', name: 'Song' },
  { id: 'adult-point', name: 'Message point' },
] as const;

/** The app's own gesture, on the page: choose a screen in Preview, press Take, and it goes on air through the real retreat transition. */
export function Switcher() {
  const [air, setAir] = useState(0);
  const [next, setNext] = useState(3);
  const [busy, setBusy] = useState(false);
  const [said, setSaid] = useState('');
  const sting = useRef<HTMLVideoElement>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const take = useCallback(() => {
    if (busy || next === air) return;
    const line = CUES[next].id.startsWith('campus') ? 'campus' : 'adult';
    const cut = line === 'campus' ? 620 : 700;
    const v = sting.current;
    const land = () => {
      setAir(next);
      setNext((next + 1) % CUES.length);
      setSaid(`${CUES[next].name} is on air`);
    };
    // Safari cannot draw this see-through video, so it changes with a plain fade there.
    const plain = !v || matchMedia('(prefers-reduced-motion: reduce)').matches || /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    if (plain) return land();
    setBusy(true);
    v.src = `/dclmpresents/clips/stinger-${line}.webm`;
    v.onplaying = () => {
      v.onplaying = null;
      v.style.opacity = '1';
      timers.current.push(window.setTimeout(land, cut));
    };
    const end = () => {
      v.style.opacity = '0';
      setBusy(false);
    };
    v.onended = end;
    v.play().catch(() => {
      v.onplaying = null;
      land();
      end();
    });
  }, [air, next, busy]);

  return (
    <div className="switcher">
      <div className="mon mon-pvw">
        <p><span className="dot dot-blue" />Preview</p>
        <div className="screen"><Clip name={`sample-${CUES[next].id}`} label={`Preview: ${CUES[next].name}`} /></div>
      </div>
      <button className="take" onClick={take} disabled={busy || next === air}>Take</button>
      <div className="mon mon-pgm">
        <p><span className="dot dot-red" />Program<em>{CUES[air].name}</em></p>
        <div className="screen">
          <Clip name={`sample-${CUES[air].id}`} label={`On air: ${CUES[air].name}`} eager />
          <video ref={sting} className="sting" muted playsInline preload="none" aria-hidden="true" />
        </div>
      </div>
      <div className="cues" role="group" aria-label="Choose a screen for Preview">
        {CUES.map((c, i) => (
          <button key={c.id} className={i === air ? 'on-air' : i === next ? 'cued' : ''} aria-pressed={i === next} disabled={i === air} onClick={() => setNext(i)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/dclmpresents/clips/sample-${c.id}.webp`} alt="" width={1280} height={720} />
            <span>{c.name}</span>
          </button>
        ))}
      </div>
      <p className="sr" aria-live="polite">{said}</p>
    </div>
  );
}
