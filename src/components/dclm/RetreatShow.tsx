'use client';
import { useEffect, useState } from 'react';
import { DAYS, SESSIONS, type Line } from '@/lib/dclm/sessions';
import { Clip } from './Clip';

const SCREENS: { id: string; name: string; use: string; wide?: boolean }[] = [
  { id: 'countdown', name: 'Countdown', use: 'Counts to the start time you set', wide: true },
  { id: 'topic', name: 'Topic', use: 'Session, title and text' },
  { id: 'point', name: 'Message point', use: 'With the scripture under it' },
  { id: 'point-sub', name: 'Sub-points', use: 'All three on one screen' },
  { id: 'programme', name: 'Programme', use: 'The day, with the current session marked' },
  { id: 'scripture', name: 'Bible verse', use: 'Fits short verses and long ones', wide: true },
  { id: 'lyrics', name: 'Song', use: 'Two lines at a time' },
  { id: 'memory', name: 'Memory verse', use: 'Words hide, and the church fills them in' },
  { id: 'wall', name: 'Day in pictures', use: 'Many photos at once' },
  { id: 'notice', name: 'Notice', use: 'Announcements between sessions' },
  { id: 'portrait', name: 'Minister', use: 'Photo, name and office', wide: true },
  { id: 'photos', name: 'Photo ministration', use: 'Follows a folder of pictures' },
];
const LOWERS = [['topic', 'Topic'], ['point', 'Point'], ['scripture', 'Scripture']];

/** The retreat page. The Adult and Campus switch changes the whole page, as it does in the app. */
export function RetreatShow({ start }: { start: Line }) {
  const [line, setLine] = useState<Line>(start);
  const [day, setDay] = useState('Friday');
  const [id, setId] = useState(`${start}-fri-teaching`);
  const list = SESSIONS.filter((s) => s.line === line && s.day === day);
  const now = list.find((s) => s.id === id) ?? list[0];

  useEffect(() => {
    document.body.dataset.line = line;
    return () => void delete document.body.dataset.line;
  }, [line]);

  const turn = (l: Line) => {
    setLine(l);
    // Keep the same session when the other line has it too.
    const same = `${l}${id.slice(id.indexOf('-'))}`;
    if (SESSIONS.some((s) => s.id === same)) setId(same);
    history.replaceState(null, '', `?line=${l}`);
  };

  return (
    <div className={`rt rt-${line}`}>
      <section className="rt-hero">
        <Clip name={`sample-${line}-theme`} label="Fresh Focus on Jesus Our Redeemer. December Retreat, 24 to 28 December 2026" eager />
        <div className="rt-hero-text">
          <h1>December Retreat 2026, ready to go on air</h1>
          <p>Screens, session openers, lower thirds and transitions in one design. They are free, and already inside DCLM Present.</p>
        </div>
      </section>

      <div className="rt-bar">
        <div className="seg" role="group" aria-label="Retreat design">
          <button aria-pressed={line === 'adult'} onClick={() => turn('adult')}>Adult</button>
          <button aria-pressed={line === 'campus'} onClick={() => turn('campus')}>Campus</button>
        </div>
        <p>{line === 'adult' ? 'A lens coming into focus, with light that follows the time of day.' : 'Torn paper, bold type and quick movement for DLCF.'}</p>
      </div>

      <section className="rt-sessions" aria-labelledby="ses-h">
        <h2 id="ses-h">Find your session</h2>
        <div className="days" role="group" aria-label="Day">
          {DAYS.map((d) => (
            <button key={d.day} aria-pressed={d.day === day} onClick={() => { setDay(d.day); setId(SESSIONS.find((s) => s.line === line && s.day === d.day)!.id); }}>
              <b>{d.short}</b> {d.date}
            </button>
          ))}
        </div>
        <div className="ses">
          <ul>
            {list.map((s) => (
              <li key={s.id}>
                <button aria-pressed={s.id === now.id} onClick={() => setId(s.id)}>
                  <span className="t">{s.time.split('–')[0].replace(/[ap]m$/, '') || 'Closing'}</span>
                  <span><b>{s.name}</b><small>{s.topic}</small></span>
                </button>
              </li>
            ))}
          </ul>
          <div className="ses-view">
            <div className="screen"><Clip name={now.id} label={`${now.name}: ${now.topic}`} /></div>
            <p>{[now.day, now.time, now.text].filter(Boolean).join('  ·  ')}</p>
          </div>
        </div>
      </section>

      <section className="rt-screens" aria-labelledby="scr-h">
        <h2 id="scr-h">A screen for every moment</h2>
        <ul>
          {SCREENS.map((s) => (
            <li key={s.id} className={s.wide ? 'wide' : ''}>
              <div className="screen"><Clip name={`sample-${line}-${s.id}`} label={`${s.name} screen`} /></div>
              <h3>{s.name}</h3>
              <p>{s.use}</p>
            </li>
          ))}
        </ul>
        <p className="note">Names, photos and points shown here are samples. You type your own.</p>
      </section>

      <section className="rt-lowers" aria-labelledby="low-h">
        <h2 id="low-h">Lower thirds for your camera</h2>
        <ul>
          {LOWERS.map(([k, n]) => (
            <li key={k}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/dclmpresents/clips/lower-${line}-${k}.webp`} alt={`${n} lower third`} width={1280} height={266} loading="lazy" />
            </li>
          ))}
        </ul>
        <p>See-through over NDI, so they sit straight on your picture in vMix.</p>
      </section>
    </div>
  );
}
