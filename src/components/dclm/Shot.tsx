import Image from 'next/image';

/** A picture of the app. Pressing it opens it full size. */
export function Shot({ src, alt, w = 1600, h = 900, cap, eager }: { src: string; alt: string; w?: number; h?: number; cap?: string; eager?: boolean }) {
  const href = `/dclmpresents/app/${src}.webp`;
  return (
    <figure>
      <a className="zoom" href={href} target="_blank" title="Open the picture full size"><Image unoptimized src={href} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} className="shot" /></a>
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  );
}
