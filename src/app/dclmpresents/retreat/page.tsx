import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { RetreatShow } from '@/components/dclm/RetreatShow';

export const metadata: Metadata = {
  title: 'December Retreat 2026',
  description: 'Free Adult and Campus screens for the Deeper Life December Retreat, 24 to 28 December 2026: session openers, countdowns, Bible verses, songs, lower thirds and transitions.',
};

export default function Retreat({ searchParams }: { searchParams: { line?: string | string[] } }) {
  const { line } = searchParams;
  return (
    <>
      <RetreatShow start={line === 'campus' ? 'campus' : 'adult'} />
      <section className="rt-how">
        <div>
          <h2>Ready in three steps</h2>
          <ol>
            <li><h3>Turn it on</h3><p>In the app, press the Retreat button at the top and choose Adult or Campus.</p></li>
            <li><h3>Load the day</h3><p>Press “Load Friday’s order of service”, or any other day. The songs, countdowns and openers are already in order.</p></li>
            <li><h3>Take</h3><p>Go through the list and press Take. The session and its light change by themselves.</p></li>
          </ol>
          <Link href="/dclmpresents/download" className="btn btn-red">Get it free</Link>
        </div>
        <Image unoptimized src="/dclmpresents/shots/show-verse.webp" alt="DCLM Present with Friday’s order of service on the left, John 17:17 on air, and the retreat sessions on the right" width={2000} height={1125} sizes="(max-width: 900px) 100vw, 760px" className="shot" />
      </section>
    </>
  );
}
