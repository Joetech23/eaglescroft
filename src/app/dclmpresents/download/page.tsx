import type { Metadata } from 'next';
import Link from 'next/link';
import { GetForm } from '@/components/dclm/GetForm';
import { latestRelease } from '@/lib/dclm/release';
import { GROUP_URL, WHATSAPP_URL } from '@/lib/dclm/site';

export const metadata: Metadata = { title: 'Get it free', description: 'Get the free download link for DCLM Present by email or WhatsApp.' };

/** Rebuilt at most every 5 minutes, so a new GitHub release shows here by itself. */
export const revalidate = 300;

export default async function Download() {
  const { version, size } = await latestRelease();
  return (
    <div className="dl">
      <section className="dl-top">
        <div>
          <h1>Get DCLM Present, free</h1>
          <p>We will send you the download link. Open it on the Windows computer you use for the service.</p>
          <dl>
            <div><dt>Version</dt><dd>{version}</dd></div>
            <div><dt>Download</dt><dd>{size}</dd></div>
            <div><dt>Works on</dt><dd>Windows 10 and 11, 64-bit</dd></div>
            <div><dt>Price</dt><dd>Free</dd></div>
          </dl>
        </div>
        <GetForm whatsapp={WHATSAPP_URL} group={GROUP_URL} />
      </section>
      <section className="dl-help">
        <h2>Installing it</h2>
        <p className="lead"><b>Already have the app?</b> It updates by itself when the internet is on. If yours is older than version 0.20, install this one over it: your songs and services stay.</p>
        <ol>
          <li><h3>Open the file</h3><p>Double-click the file you downloaded.</p></li>
          <li><h3>If Windows shows a blue warning</h3><p>Windows warns about new apps it has not seen often. If your file came from the link we sent you, press “More info”, then “Run anyway”. <Link href="/dclmpresents/security#check">Check that the file is the real one</Link>.</p></li>
          <li><h3>Learn how to use it</h3><p>The app shows you around the first time it opens. Then watch the <Link href="/dclmpresents/tutorial">8‑minute tutorial</Link>.</p></li>
          <li><h3>Test before the service</h3><p>Try it with your own projector or vMix a day before you use it live. Something not right? See the <Link href="/dclmpresents/questions">questions and answers</Link>.</p></li>
        </ol>
      </section>
    </div>
  );
}
