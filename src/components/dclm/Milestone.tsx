import Link from 'next/link';
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_WHATSAPP_URL, GROUP_URL } from '@/lib/dclm/site';
import { MILESTONE } from '@/lib/dclm/milestone';

/** The thank-you notice on the DCLM Present home page. */
export function ThankYou() {
  return (
    <section className="thanks" aria-labelledby="thanks-h">
      <div className="thanks-text">
        <p className="thanks-tag">Thank you</p>
        <h2 id="thanks-h"><span>100+</span> churches in just days.</h2>
        <p>{MILESTONE.body}</p>
        <p className="cta-row">
          <Link href="/dclmpresents/download" className="btn btn-red">Get it free</Link>
          <a href={GROUP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Join the WhatsApp community</a>
        </p>
      </div>
      <dl className="thanks-stats">
        {MILESTONE.stats.map(([v, l]) => <div key={l}><dt className="sr">{l}</dt><dd className="v">{v}</dd><dd>{l}</dd></div>)}
      </dl>
    </section>
  );
}

/** Official contact for DCLM Present: WhatsApp, email and the community. */
export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <div>
        <h2 id="contact-h">Contact us</h2>
        <p className="lead">For questions, help with the app, or to reach us officially, message us on WhatsApp or send an email. We reply as soon as we can.</p>
      </div>
      <ul>
        {CONTACT_WHATSAPP_URL && (
          <li><a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><span className="k">WhatsApp</span><span className="v">{CONTACT_PHONE}</span></a></li>
        )}
        <li><a href={`mailto:${CONTACT_EMAIL}`}><span className="k">Email</span><span className="v">{CONTACT_EMAIL}</span></a></li>
        <li><a href={GROUP_URL} target="_blank" rel="noopener noreferrer"><span className="k">WhatsApp community</span><span className="v">Updates, tips and help from other media teams</span></a></li>
      </ul>
    </section>
  );
}
