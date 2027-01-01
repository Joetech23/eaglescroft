import type { ReactNode } from 'react';

/**
 * Plain text with four marks, for the answers and the legal pages:
 * **bold**, [[Key]], `typed text` and [words](/address).
 */
const MARKS = /\*\*(.+?)\*\*|\[\[(.+?)\]\]|`(.+?)`|\[([^\]]+)\]\(([^)]+)\)/g;

export function rich(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of Array.from(text.matchAll(MARKS))) {
    const start = m.index ?? 0;
    if (start > at) out.push(text.slice(at, start));
    at = start + m[0].length;
    const [, bold, key, code, words, href] = m;
    if (bold) out.push(<b key={at}>{bold}</b>);
    else if (key) out.push(<kbd key={at}>{key}</kbd>);
    else if (code) out.push(<code key={at}>{code}</code>);
    else out.push(<a key={at} href={href} {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{words}</a>);
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

/** The same text without its marks, for searching. */
export const plain = (text: string) => text.replace(MARKS, (_, b, k, c, w) => b ?? k ?? c ?? w);

/** A paragraph, a list, or two columns of facts. */
export type Block = string | string[] | { head: [string, string]; rows: [string, string][] };

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    if (typeof b === 'string') return <p key={i}>{rich(b)}</p>;
    if (Array.isArray(b)) return <ul key={i}>{b.map((x) => <li key={x}>{rich(x)}</li>)}</ul>;
    return (
      <table key={i}>
        <thead><tr><th scope="col">{b.head[0]}</th><th scope="col">{b.head[1]}</th></tr></thead>
        <tbody>{b.rows.map(([a, c]) => <tr key={a}><th scope="row">{rich(a)}</th><td>{rich(c)}</td></tr>)}</tbody>
      </table>
    );
  });
}
