import type { ReactNode } from 'react';
import { UPDATED, type Page } from '@/lib/dclm/legal';
import { Blocks, rich } from '@/lib/dclm/rich';
import { OnThisPage } from './OnThisPage';

/** The layout of the privacy, terms, credits and security pages: the short version first, then the whole text. */
export function Paper({ page, extra = {} }: { page: Page; extra?: Record<string, ReactNode> }) {
  const links = page.sections.map((s) => [s.id, s.title]);
  return (
    <>
      <section className="paper-top">
        <div>
          <h1>{page.title}</h1>
          <p>{page.lead}</p>
          <p className="paper-date">Last changed on {UPDATED}</p>
        </div>
        <div className="paper-short">
          <h2>In short</h2>
          <ul>{page.short.map((s) => <li key={s}>{rich(s)}</li>)}</ul>
        </div>
      </section>
      <div className="tut paper">
        <nav className="tut-nav" aria-label="On this page"><p>On this page</p><ol>{links.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ol></nav>
        <OnThisPage links={links} />
        <div className="tut-body">
          {page.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>{s.title}</h2>
              <Blocks blocks={s.body} />
              {extra[s.id]}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
