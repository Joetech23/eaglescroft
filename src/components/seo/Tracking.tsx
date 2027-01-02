'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { googleRuns, mayTrack, saveAnswer, useAnswer } from '@/lib/consent'

/**
 * Google Tag Manager for the Eaglescroft pages, only after the visitor says yes. Until they answer, a small
 * question is shown and nothing is asked of Google. There is no <noscript> tag: without JavaScript nobody can say yes.
 */
export default function Tracking({ id }: { id: string }) {
  const allowed = mayTrack(usePathname() ?? '/')
  const answer = useAnswer()

  // Coming from a tracked page to a private one without a full load would bring Google's script along.
  useEffect(() => {
    if (!allowed && googleRuns()) window.location.reload()
  }, [allowed])

  if (!allowed) return null
  if (answer === 'ask') return <Question />
  if (answer !== 'yes') return null
  return (
    <Script id="gtm-base" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${id}');`}
    </Script>
  )
}

/** Both answers look the same on purpose: saying no must be as easy as saying yes. */
export const answerButton =
  'flex-1 whitespace-nowrap rounded-full border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white'

function Question() {
  return (
    <section
      aria-label="Question about counting visits"
      className="fixed inset-x-3 bottom-3 z-[140] rounded-3xl border border-navy/10 bg-white p-5 text-navy shadow-[0_24px_70px_rgba(0,10,34,0.35)] lg:bottom-5 lg:left-5 lg:right-[110px] lg:flex lg:max-w-[980px] lg:items-center lg:gap-8 lg:py-4 lg:pl-6 lg:pr-4 print:hidden"
    >
      <div>
        <h2 className="font-display text-[17px] font-semibold tracking-tight">May we count your visit?</h2>
        <p className="mt-1.5 text-[14px] leading-relaxed text-navy/70">
          We would like to use Google to see which pages people read, so that we can make this website better. Google may set cookies. Nothing
          starts unless you say yes. <Link href="/privacy" className="font-semibold text-gold-600 underline underline-offset-2">Read our privacy page</Link>
        </p>
      </div>
      <div className="mt-4 flex gap-2.5 lg:mt-0 lg:flex-none">
        <button type="button" onClick={() => saveAnswer('no')} className={answerButton}>No, thank you</button>
        <button type="button" onClick={() => saveAnswer('yes')} className={answerButton}>Yes, you may</button>
      </div>
    </section>
  )
}
