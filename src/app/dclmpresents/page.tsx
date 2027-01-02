import Image from 'next/image';
import Link from 'next/link';
import { Contact, ThankYou } from '@/components/dclm/Milestone';
import { Shot } from '@/components/dclm/Shot';
import { Switcher } from '@/components/dclm/Switcher';

const look = (name: string) => `/dclmpresents/looks/${name}.webp`;
const SERVICE = [
  { img: look('open-book-adult-countdown'), alt: 'A countdown in the Open Book theme', when: 'Before the service', what: 'Fill the wait', text: 'Standby screens, the day’s programme and a clock that counts down to the start. They play until you take something else.' },
  { img: look('still-waters-adult-hymn'), alt: 'Two lines of a hymn in the Still Waters theme', when: 'Songs', what: 'Call hymns by number', text: 'Type a GHS number and the verses are ready, with the chorus after each one. Add your choir songs in the order you sing them: chorus, bridge, coda and ending too.' },
  { img: look('open-door-adult-verse'), alt: 'John 3:16 in the Open Door theme', when: 'Bible reading', what: 'Type “jn 3 16” and press Enter', text: 'The whole King James Bible is inside and works without internet. The arrow keys move to the next verse.' },
  { img: look('dclm-adult-point'), alt: 'A message point in the DCLM theme', when: 'The message', what: 'Points as they are preached', text: 'Paste the outline once. Show each point full screen, on a card, or as a lower third over your camera.' },
  { img: '/dclmpresents/app/message-map.webp', alt: 'The Message map: every verse, point and song of a service with its time, and a button to save a clip', when: 'After the service', what: 'Find the moment again', text: 'Record the message, then open the Message map. Find a verse or a word, play it, and save that part as a short video.' },
];

const MORE = [
  ['vMix and OBS over NDI®', <>The app appears in vMix as an input, and lower thirds arrive already see-through. vMix or NDI Tools must be installed. <a href="https://ndi.video" target="_blank" rel="noopener noreferrer">About NDI</a>.</>],
  ['Find anything', 'One box for verses, hymns, words of a song, pictures and cameras. Press Ctrl + F.'],
  ['Calm screen', 'Something went wrong? Press Ctrl + E and the church logo covers the projector until you are ready.'],
  ['Check this service', 'Before Sunday, the app tells you if a picture or song is missing, or if words are too long.'],
  ['One file to another PC', 'Take the whole service with its songs, pictures and videos to another computer.'],
  ['Modules by link', <>Get a whole programme, with its look, songs and order, from one link or code. <Link href="/dclmpresents/modules">See the modules</Link>, or make your own to share.</>],
  ['PowerPoint, PDF, pictures and video', 'Bring in what other people hand you on the day.'],
  ['Light mode', 'For an older computer. Moving scenery stands still and the words stay smooth.'],
  ['Works offline', 'Bible, hymns, screens and offline voice keep working when the network does not.'],
] as const;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>The whole service, on screen, from one window.</h1>
          <div>
            <p>DCLM Present is a free Windows app for Deeper Life media units. Bible verses, hymns, message points, lower thirds, cameras and countdowns are all ready to go on air.</p>
            <p className="cta-row"><Link href="/dclmpresents/download" className="btn btn-light">Get it free</Link><a href="#new" className="btn btn-line">See what is new</a></p>
          </div>
        </div>
        <p className="try">Try it. Pick a screen and a theme, then press Take.</p>
        <Switcher />
      </section>

      <section className="new" id="new" aria-labelledby="new-h">
        <div className="new-text">
          <h2 id="new-h">What is new in 0.21.4</h2>
          <div>
            <p>Watch it in 90 seconds. If you already have the app, it updates by itself: open it with the internet on, and press <b>Restart to update</b> when it asks.</p>
          </div>
        </div>
        <video className="film" controls playsInline preload="none" poster="/dclmpresents/film/poster.webp" width={1280} height={720} aria-label="What is new in DCLM Present 0.21.4, 90 seconds, with a narrator">
          <source src="/dclmpresents/film/update-0.21.4.mp4" type="video/mp4" />
          <track kind="captions" src="/dclmpresents/film/update-0.21.4.vtt" srcLang="en" label="English" />
        </video>
        <div className="new-big">
          <Shot src="simple" alt="The Simple screen: large pictures of the slides, the order of service on the left, and one red Next button" />
          <div><h3>Simple, for a new volunteer</h3><p>Large pictures of the slides and one Next button. When you want every tool, switch to Full at the top.</p></div>
        </div>
        <div className="new-two">
          <div>
            <Shot src="stage" alt="The Stage screen page: John 3:16 in large words with the next verse under it, a sermon timer, and a box to send a message to the stage" />
            <h3>A better stage screen</h3><p>The minister sees the full words, the next verse, a timer and your message. Or the same picture as the church.</p>
          </div>
          <div>
            <Shot src="cameras" h={680} alt="The Cameras page: a camera on a preacher at the left, and ways to mix it with the words at the right" />
            <h3>Cameras and YouTube livestream</h3><p>Show a camera full screen, beside the words or in a corner. Bring in a YouTube livestream with pause, volume and Go to live.</p>
          </div>
        </div>
      </section>

      <section className="service" id="service">
        <h2>One service, start to finish</h2>
        <ol>
          {SERVICE.map((s) => (
            <li key={s.when}>
              <div className="screen"><Image unoptimized src={s.img} alt={s.alt} width={1120} height={630} /></div>
              <div><p className="when">{s.when}</p><h3>{s.what}</h3><p>{s.text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="voice" id="voice">
        <div className="voice-text">
          <h2>The preacher says it. The verse is ready.</h2>
          <p className="lead">Voice control listens to the message and finds the Bible verses for you. In our test with two recorded sermons, it found 70 of the 75 verses.</p>
        </div>
        <dl className="voice-facts">
          <div><dt>When the verse is named</dt><dd>“John chapter seventeen and verse seventeen” brings up John 17:17.</dd></div>
          <div><dt>When it is only quoted</dt><dd>“So then faith cometh by hearing” finds Romans 10:17, with no reference spoken.</dd></div>
          <div><dt>When the preacher goes back</dt><dd>“Back to our text” returns to the verse where the reading stopped.</dd></div>
          <div><dt>You stay in charge</dt><dd>Verses wait in Preview until you press Take. No listening tool hears every word correctly, so check before it goes live.</dd></div>
          <div><dt>Offline</dt><dd>Download the listening pack once (63 MB). After that it runs without internet, and the sound stays on your computer.</dd></div>
          <div><dt>Online</dt><dd>It hears better, but the sound goes to a speech company while it listens. <Link href="/dclmpresents/privacy#listening">What that means</Link>.</dd></div>
        </dl>
      </section>

      <section className="yours">
        <div className="yours-logo">
          <Shot src="themes" alt="The Themes window: five themes, with a picture of each for Bible verses, hymns, songs, points, titles, countdowns and lower thirds" />
          <h3>Put your own look on it</h3><p>Change the colours, letters and pictures of a theme, and add your own logo. Your branch or programme can have its own.</p>
        </div>
        <figure className="yours-phone">
          <Image unoptimized src="/dclmpresents/app/remote.webp" alt="The phone remote: John 3:16 on air, John 3:17 next, with Prev, Take, Next, Clear, Black and Calm buttons" width={780} height={1394} sizes="300px" className="shot" />
          <figcaption><h3>Run it from your phone</h3><p>Take, clear and move through the service from anywhere on the same Wi-Fi.</p></figcaption>
        </figure>
      </section>

      <section className="more">
        <h2>Also inside</h2>
        <dl>{MORE.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>

      <ThankYou />

      <section className="free">
        <h2>All of it is free.</h2>
        <p>The app, voice control, every theme and every update.</p>
        <p className="cta-row"><Link href="/dclmpresents/download" className="btn btn-light">Get it free</Link><Link href="/dclmpresents/questions" className="btn btn-line">Questions and answers</Link></p>
      </section>

      <Contact />
    </>
  );
}
