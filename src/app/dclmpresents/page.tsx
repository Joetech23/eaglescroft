import Image from 'next/image';
import Link from 'next/link';
import { Clip } from '@/components/dclm/Clip';
import { Switcher } from '@/components/dclm/Switcher';
import { Contact, ThankYou } from '@/components/dclm/Milestone';

const SERVICE = [
  { clip: 'sample-adult-countdown', when: 'Before the service', what: 'Fill the wait', text: 'Standby screens, the day’s programme and a countdown to the exact start time. They play until you take something else.' },
  { clip: 'sample-campus-lyrics', when: 'Songs', what: 'Call hymns by number', text: 'Type a hymn number and the verses are ready, with the chorus after each one. Add your own choir songs too.' },
  { clip: 'sample-adult-scripture', when: 'Bible reading', what: 'Type “jn 3 16” and press Enter', text: 'The whole King James Bible is inside, ready without internet. The arrow keys move to the next verse.' },
  { clip: 'sample-campus-point-sub', when: 'The message', what: 'Points as they are preached', text: 'Type the topic, points and references once. Show each one full screen, on a card, or as a lower third over your camera.' },
  { clip: 'sample-adult-portrait', when: 'Ministration', what: 'Photos and names', text: 'Show the choir, the minister, or a whole folder of pictures. New photos join by themselves while the screen is on air.' },
];

const MORE = [
  ['vMix over NDI', 'The app appears in vMix as an input. Lower thirds arrive already see-through. You need vMix or NDI Tools installed.'],
  ['Projector and stage screen', 'Send the picture to a projector, and show the minister what is next on another screen.'],
  ['PowerPoint, pictures and video', 'Bring in slides and media that other people hand you on the day.'],
  ['Transitions', 'Cut, fade, wipe, dip and branded transitions, with a preview before you take.'],
  ['Order of service', 'Prepare the day once, save it, and send the file to another branch.'],
  ['Works offline', 'Bible, songs, screens and offline voice keep working when the network does not.'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>The whole service, on screen, from one window.</h1>
          <div>
            <p>DCLM Present is a free Windows app for Deeper Life media units. Bible verses, hymns, message points, lower thirds and countdowns are all ready to go on air.</p>
            <p className="cta-row"><Link href="/dclmpresents/download" className="btn btn-light">Get it free</Link><Link href="/dclmpresents/retreat" className="btn btn-line">See the retreat screens</Link></p>
          </div>
        </div>
        <p className="try">Try it. Pick a screen below, then press Take.</p>
        <Switcher />
      </section>

      <ThankYou />

      <section className="duo" aria-labelledby="duo-h">
        <div className="duo-adult"><Clip name="sample-adult-topic" label="A topic screen in the Adult retreat design" /></div>
        <div className="duo-campus"><Clip name="sample-campus-topic" label="A topic screen in the Campus retreat design" /></div>
        <div className="duo-text">
          <h2 id="duo-h">The December Retreat is already inside.</h2>
          <p>Every session from 24 to 28 December, dressed for Adult and for Campus. Choose one, and the whole app changes with it.</p>
          <Link href="/dclmpresents/retreat" className="btn btn-red">Explore the retreat design</Link>
        </div>
      </section>

      <section className="service" id="service">
        <h2>One service, start to finish</h2>
        <ol>
          {SERVICE.map((s) => (
            <li key={s.when}>
              <div className="screen"><Clip name={s.clip} label={`${s.when} screen`} /></div>
              <div><p className="when">{s.when}</p><h3>{s.what}</h3><p>{s.text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="voice" id="voice">
        <div className="voice-text">
          <h2>The preacher says it. The verse is ready.</h2>
          <p className="lead">Voice control listens to the message and finds the Bible verses for you.</p>
        </div>
        <Image unoptimized src="/dclmpresents/shots/sermon.webp" alt="The Live Sermon screen: a transcript on the left, detected verses Romans 5:1, Romans 10:17 and John 17:17 in the middle, and John 17:17 on air on the right" width={2000} height={1125} sizes="(max-width: 520px) 1px, 100vw" className="shot wide-only" />
        <Image unoptimized src="/dclmpresents/shots/sermon-phone.webp" alt="Verses found by voice: Romans 5:1, Romans 10:17 found from a quote, and John 17:17 on air" width={528} height={840} sizes="(max-width: 520px) 100vw, 1px" className="shot phone-only" />
        <dl className="voice-facts">
          <div><dt>When the verse is named</dt><dd>“John chapter seventeen and verse seventeen” brings up John 17:17.</dd></div>
          <div><dt>When it is only quoted</dt><dd>“So then faith cometh by hearing” finds Romans 10:17, with no reference spoken.</dd></div>
          <div><dt>You stay in charge</dt><dd>Finds wait in Preview until you press Take. No listening tool hears every word correctly, so check before it goes live.</dd></div>
          <div><dt>Free, and on your own computer</dt><dd>Download the voice pack once, then it runs without internet. Online engines are optional and use your own account with them.</dd></div>
        </dl>
      </section>

      <section className="yours">
        <figure className="yours-logo">
          <Image unoptimized src="/dclmpresents/shots/logo.webp" alt="The logo window, with controls for picture, corner, size and strength" width={1774} height={986} sizes="(max-width: 900px) 100vw, 760px" className="shot" />
          <figcaption><h3>Put your own logo on it</h3><p>Add, move, resize or hide the logo. Your branch or programme can have its own.</p></figcaption>
        </figure>
        <figure className="yours-phone">
          <Image unoptimized src="/dclmpresents/shots/remote.webp" alt="The phone remote, with Previous, Take and Next buttons above the song’s verses" width={750} height={1340} sizes="300px" className="shot" />
          <figcaption><h3>Run it from your phone</h3><p>Take, clear and move through the service from anywhere on the same Wi-Fi.</p></figcaption>
        </figure>
      </section>

      <section className="more">
        <h2>Also inside</h2>
        <dl>{MORE.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <section className="free">
        <h2>All of it is free.</h2>
        <p>The app, voice control and every retreat screen. More templates and updates are coming, and you will get those free too.</p>
        <p className="cta-row"><Link href="/dclmpresents/download" className="btn btn-light">Get it free</Link><Link href="/dclmpresents/tutorial" className="btn btn-line">Watch the tutorial</Link></p>
      </section>

      <Contact />
    </>
  );
}
