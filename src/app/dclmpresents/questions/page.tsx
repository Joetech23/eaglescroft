import type { Metadata } from 'next';
import Link from 'next/link';
import { Questions } from '@/components/dclm/Questions';
import { CONTACT_WHATSAPP_URL } from '@/lib/dclm/site';

export const metadata: Metadata = {
  title: 'Questions and answers',
  description: 'Answers for DCLM Present: projector and stage screen, vMix and Zoom, updates, Bible, hymns, cameras, recording, voice and slow computers.',
};

export default function Page() {
  return (
    <>
      <Questions />
      <section className="free">
        <h2>Still not clear?</h2>
        <p>Tell us what you pressed and what happened. We read every message.</p>
        <p className="cta-row">
          <Link href="/dclmpresents/feedback#question" className="btn btn-light">Ask us</Link>
          {CONTACT_WHATSAPP_URL && <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">Write on WhatsApp</a>}
        </p>
      </section>
    </>
  );
}
