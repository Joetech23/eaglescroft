'use client';
import { useEffect, useRef } from 'react';

/** A silent looping clip. It loads and plays only while it is on screen, and stays a still picture for people who ask for less motion. */
export function Clip({ name, label, eager }: { name: string; label: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) void v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [name]);
  return (
    <video key={name} ref={ref} className="clip" muted loop playsInline preload={eager ? 'auto' : 'none'} poster={`/dclmpresents/clips/${name}.webp`} aria-label={label} role="img">
      <source src={`/dclmpresents/clips/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
