import type { Metadata } from 'next';
import Link from 'next/link';
import { FeedbackForm } from '@/components/dclm/FeedbackForm';
import { latestRelease } from '@/lib/dclm/release';

export const metadata: Metadata = { title: 'Feedback', description: 'Tell us how DCLM Present worked in your church, report a problem or share an idea.' };

/** Rebuilt at most every 5 minutes, so the version hint follows the newest release. */
export const revalidate = 300;

export default async function Feedback() {
  const { version } = await latestRelease();
  return (
    <section className="dl-top fb-top">
      <div>
        <h1>Tell us how it went</h1>
        <p>Your message helps us make DCLM Present better for every media unit. Good news, problems and ideas are all welcome.</p>
        <ul>
          <li><b>Is something not working?</b> The answer may already be in <Link href="/dclmpresents/tutorial#problems">When something goes wrong</Link>.</li>
          <li><b>Not sure how to do something?</b> Look in the <Link href="/dclmpresents/tutorial">tutorial</Link>.</li>
        </ul>
      </div>
      <FeedbackForm version={version} />
    </section>
  );
}
