'use client'

import { saveAnswer, useAnswer } from '@/lib/consent'
import { answerButton } from './Tracking'

/** On the privacy page: shows the visitor's answer and lets them change it. */
export default function TrackingChoice() {
  const answer = useAnswer()
  const now = { yes: 'You said yes. We may count your visits.', no: 'You said no. We do not count your visits.', ask: 'You have not answered yet, so we do not count your visits.', wait: '…' }[answer]
  return (
    <div className="rounded-2xl border border-navy/10 bg-white p-5 shadow-soft">
      <p role="status" className="font-semibold text-navy">{now}</p>
      <div className="mt-4 flex max-w-[420px] gap-2.5">
        <button type="button" aria-pressed={answer === 'no'} onClick={() => saveAnswer('no')} className={`${answerButton} aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white`}>No, thank you</button>
        <button type="button" aria-pressed={answer === 'yes'} onClick={() => saveAnswer('yes')} className={`${answerButton} aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white`}>Yes, you may</button>
      </div>
    </div>
  )
}
