import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import PageHeader from '@/components/sections/PageHeader'
import TrackingChoice from '@/components/seo/TrackingChoice'
import { siteConfig } from '@/lib/site'

/**
 * Privacy of the Eaglescroft website and the client portal. Plain words, and only what is true of the site.
 * When the site changes what it sends or keeps, change it here and change UPDATED.
 * DCLM Present has its own page: src/lib/dclm/legal.ts.
 */
const UPDATED = '2 January 2027'

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What the Eaglescroft website and client portal know about you, where it goes, and how to have it deleted.',
}

const link = 'font-semibold text-gold-600 underline underline-offset-2'
const Mail = () => <a href={`mailto:${siteConfig.email}`} className={link}>{siteConfig.email}</a>

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-navy">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-navy/75">{children}</div>
    </section>
  )
}

/** Two columns on a computer. On a phone each row becomes a small block, so that nothing has to scroll sideways. */
function Rows({ head, rows }: { head: [string, string]; rows: [ReactNode, ReactNode][] }) {
  return (
    <table className="block w-full text-left text-[15px] sm:table">
      <thead className="sr-only sm:not-sr-only sm:table-header-group">
        <tr>{head.map((h) => <th key={h} scope="col" className="border-b border-navy/15 py-2.5 pr-5 text-[13px] font-semibold text-navy/55">{h}</th>)}</tr>
      </thead>
      <tbody className="block sm:table-row-group">
        {rows.map(([a, b], i) => (
          <tr key={i} className="block border-b border-navy/10 py-3 sm:table-row sm:py-0">
            <th scope="row" className="block align-top font-semibold text-navy sm:table-cell sm:w-[36%] sm:py-3.5 sm:pr-5">{a}</th>
            <td className="mt-1 block align-top sm:mt-0 sm:table-cell sm:py-3.5">{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const List = ({ children }: { children: ReactNode }) => <ul className="list-disc space-y-2 pl-5 marker:text-navy/35">{children}</ul>

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow={`Updated ${UPDATED}`} title="Privacy" intro="What this website and the client portal know about you, where it goes, and how to have it deleted." />

      <div className="container-x max-w-3xl space-y-14 py-16 md:py-20">
        <div className="rounded-3xl bg-navy-50 p-6 text-navy md:p-8">
          <h2 className="font-display text-lg font-semibold">In short</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-navy/80">
            <li>You can read this website without telling us who you are.</li>
            <li>We count visits with Google only if you say yes. You can <a href="#choice" className={link}>change your answer</a> at any time.</li>
            <li>We do not sell your information, and we show no advertising.</li>
            <li>If you are our client, the portal keeps what we need for your project and your invoices.</li>
          </ul>
        </div>

        <Part id="who" title="Who we are">
          <p>{siteConfig.legalName}, {siteConfig.location}, runs this website and the client portal. Under the Nigeria Data Protection Act 2023 we are the data controller for the information on this page.</p>
          <p>Questions, or a request about your information: <Mail /> or {siteConfig.phoneDisplay}.</p>
          <p>Our free church app, DCLM Present, has <Link href="/dclmpresents/privacy" className={link}>its own privacy page</Link>. There is no tracking on its pages.</p>
        </Part>

        <Part id="choice" title="Counting visits: your choice">
          <p>If you say yes, your browser loads Google Tag Manager. We can use it to run Google Analytics, which shows us which pages people read, roughly where they are, and what kind of device they use. We do not see your name. Google sees your internet address and may set cookies.</p>
          <p>If you say no, or do not answer, nothing is loaded from Google. The website works the same. We never count visits inside the client portal.</p>
          <TrackingChoice />
        </Part>

        <Part id="website" title="What this website collects">
          <Rows head={['When', 'What happens']} rows={[
            ['You open a page', 'The company that hosts the website sees your internet address and type of browser, as with every website. Some pictures come from Unsplash, Random User and thum.io, so these companies see the same.'],
            ['You use the contact form', 'The form opens your own email app with your message in it. We get nothing until you press send there.'],
            ['You write to us or call us', 'We keep your message and your address or number. If you use WhatsApp, its own privacy policy applies too.'],
            ['You use the chat helper', 'The answers come from a list inside the page. What you type does not reach us.'],
          ]} />
        </Part>

        <Part id="portal" title="If you are our client">
          <p>We make your portal account for you. In it we keep:</p>
          <List>
            <li>your name, email, phone number, company and picture, and when you last used the portal</li>
            <li>your project: the brief, messages, files, tasks, tickets, meetings and your review</li>
            <li>your invoices and payments</li>
          </List>
          <p>You pay by card or bank on the page of <strong className="text-navy">Paystack</strong>. Paystack gives us the amount, the date, a reference, and a few details such as the bank and the last four digits of the card. We never get the full card number or the PIN.</p>
          <p>Online meetings use <strong className="text-navy">Jitsi Meet</strong>. If you switch on alerts on your phone or computer, the company that made your browser delivers them.</p>
          <p>Only you and our team can see your project.</p>
        </Part>

        <Part id="storage" title="Cookies and what your browser remembers">
          <Rows head={['What', 'Why, and for how long']} rows={[
            ['Your answer about counting', 'So that we do not ask on every page. It stays in your browser for a year, then we ask again.'],
            ['Google cookies, such as _ga', 'Only after you say yes, to count visits. Up to two years. We remove them when you change your answer to no.'],
            ['Portal sign-in', 'Only in the client portal, to keep you signed in until you sign out.'],
            ['Portal settings', 'Light or dark screen, and which tips you have closed. They stay in your browser until you clear it.'],
          ]} />
        </Part>

        <Part id="why" title="Why we use your information">
          <List>
            <li><strong className="text-navy">To answer you</strong>, and to do the work we agreed with you.</li>
            <li><strong className="text-navy">To keep our accounts</strong>, because the law asks for it.</li>
            <li><strong className="text-navy">To keep the website safe and working</strong>, because we have a fair interest in it.</li>
            <li><strong className="text-navy">To count visits</strong>, only with your consent.</li>
          </List>
          <p>We make no automatic decisions about you.</p>
        </Part>

        <Part id="others" title="Who else handles it">
          <p>We use companies that work for us: <strong className="text-navy">Vercel</strong> (website), <strong className="text-navy">Supabase</strong> (portal database and files), <strong className="text-navy">Resend</strong> (email), <strong className="text-navy">Paystack</strong> (payments) and, if you say yes, <strong className="text-navy">Google</strong> (counting visits). Most of their computers are outside Nigeria, for example in Europe and the United States, and they protect the information under their own data protection terms. We give information to nobody else, unless the law requires it.</p>
        </Part>

        <Part id="keep" title="How long we keep it">
          <List>
            <li>Messages from people who are not our clients: 24 months at most after we last spoke.</li>
            <li>Your project in the portal: while you are our client, and until you ask us to delete it.</li>
            <li>Invoices and payments: as long as the law asks us to keep our accounts, usually six years.</li>
          </List>
        </Part>

        <Part id="rights" title="Your rights">
          <p>You may ask us for a copy of your information, to correct it, to delete it, or to stop using it. Write to <Mail /> from the same address. We answer within 30 days, and it is free.</p>
          <p>If you are not satisfied with our answer, you may complain to the <a href="https://ndpc.gov.ng" className={link}>Nigeria Data Protection Commission</a>, or to the data protection office of your own country.</p>
        </Part>

        <Part id="children" title="Children">
          <p>This website and the portal are for businesses, not for children. If a child has sent us information, tell us and we delete it.</p>
        </Part>

        <Part id="breach" title="If something goes wrong">
          <p>If information you gave us is lost or stolen, we tell the Commission within 72 hours and tell the people affected, as the law requires.</p>
        </Part>

        <Part id="changes" title="Changes">
          <p>The date at the top tells you when this page last changed. If we want to use your information in a new way, we ask you first.</p>
        </Part>
      </div>
    </>
  )
}
