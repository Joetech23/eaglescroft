'use client';
import { useEffect, useRef, useState } from 'react';

export type Part = { id: string; at: number; title: string };
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** The tutorial video with its parts beside it, laid out like the app's order of service. */
export function Lesson({ parts }: { parts: Part[] }) {
  const video = useRef<HTMLVideoElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [now, setNow] = useState(-1);
  const [from, setFrom] = useState<Part | null>(null);
  const play = (at: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = at + 0.05;
    void v.play().catch(() => {});
  };
  useEffect(() => {
    const go = (e: Event) => {
      const part = (e as CustomEvent<Part>).detail;
      play(part.at);
      setFrom(part);
      video.current?.focus({ preventScroll: true });
      video.current?.scrollIntoView({ block: 'center' });
    };
    addEventListener('lesson', go);
    return () => removeEventListener('lesson', go);
  }, []);
  // On phones the parts are a strip that slides sideways, so keep the one playing in view.
  useEffect(() => {
    const strip = list.current;
    const item = strip?.children[now] as HTMLElement | undefined;
    if (strip && item && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: item.offsetLeft - strip.offsetLeft - 12, behavior: 'smooth' });
  }, [now]);
  return (
    <>
    <div className="lesson" id="video">
      <video
        ref={video} controls playsInline preload="none" poster="/dclmpresents/tutorial/poster.webp" width={1920} height={1080} tabIndex={-1}
        aria-label="DCLM Present tutorial, 10 and a half minutes, with captions"
        onTimeUpdate={(e) => { const t = e.currentTarget.currentTime; setNow(parts.findLastIndex((p) => t >= p.at)); }}
      >
        <source src="/dclmpresents/tutorial/tutorial-720.mp4" type="video/mp4" />
      </video>
      <ol ref={list} aria-label="Parts of the video">
        {parts.map((p, i) => (
          <li key={p.id}>
            <button type="button" onClick={() => play(p.at)} aria-current={i === now ? 'true' : undefined}>
              <span className="t">{clock(p.at)}</span><span>{p.title}</span>{i === now && <em>Playing</em>}
            </button>
          </li>
        ))}
      </ol>
    </div>
    <p className="lesson-help">Turn your phone sideways and open full screen for a bigger picture.</p>
    {from && <a className="btn btn-light lesson-back" href={`#${from.id}`}>Back to the steps: {from.title}</a>}
    </>
  );
}

export function Watch({ id, at, title }: Part) {
  return (
    <button type="button" className="watch" onClick={() => dispatchEvent(new CustomEvent('lesson', { detail: { id, at, title } }))}>
      <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M0 0v14l12-7z" fill="currentColor" /></svg>
      Watch this part<span className="sr">: {title}</span> <span className="t">{clock(at)}</span>
    </button>
  );
}
