'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { communityUrl, milestone } from '@/lib/announcement'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

const KEY = `es-announcement:${milestone.id}`
const DELAY = 1400 // ms after the page loads, so the hero is seen first

/** The DCLM Present milestone, shown once per browser until the visitor closes it. */
export default function MilestonePopup() {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let seen: string | null = null
    try { seen = localStorage.getItem(KEY) } catch {}
    if (seen) return
    const t = setTimeout(() => setOpen(true), DELAY)
    return () => clearTimeout(t)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    try { localStorage.setItem(KEY, new Date().toISOString()) } catch {}
  }, [])

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="milestone"
          className="fixed inset-0 z-[140] flex items-end justify-center p-3 sm:items-center sm:p-6 print:hidden"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          {/* backdrop: a click anywhere outside the card closes it */}
          <button aria-label="Close announcement" tabIndex={-1} onClick={close}
            className="absolute inset-0 cursor-default bg-[#000615]/60 backdrop-blur-[3px]" />

          <motion.div
            role="dialog" aria-modal="true" aria-labelledby="milestone-title" aria-describedby="milestone-body"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 26, stiffness: 260 } }}
            exit={{ opacity: 0, y: 24, scale: 0.97, transition: { duration: 0.18 } }}
            className="relative w-full max-w-[460px] overflow-hidden rounded-[28px] text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
            style={{ background: 'linear-gradient(165deg,#8F0214 0%,#5c0110 38%,#0b1530 100%)' }}
          >
            {/* soft glow + dots */}
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full"
              style={{ background: 'radial-gradient(closest-side,rgba(255,200,61,0.35),transparent)' }} />
            <div aria-hidden className="bg-dots-dark pointer-events-none absolute inset-0 opacity-30" />

            <button ref={closeRef} onClick={close} aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC83D]">
              <X className="h-[18px] w-[18px]" />
            </button>

            <div className="relative px-6 pb-6 pt-7 sm:px-8 sm:pb-8 sm:pt-8">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/dclmpresents/logo.png" alt="" width={44} height={44} className="h-11 w-11 rounded-xl bg-white/95 p-1" />
                <div className="leading-tight">
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#FFC83D]">{milestone.eyebrow}</span>
                  <span className="block text-sm font-semibold text-white/90">{milestone.product}</span>
                </div>
              </div>

              <h2 id="milestone-title" className="mt-5 font-display text-[30px] font-semibold leading-[1.05] tracking-tight sm:text-[34px]">
                <span className="text-[#FFC83D]">100+</span> churches<br />in just days.
              </h2>
              <p id="milestone-body" className="mt-3.5 text-[14.5px] leading-relaxed text-white/80">{milestone.body}</p>

              <dl className="mt-5 grid grid-cols-3 gap-2">
                {milestone.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-white/[0.08] px-3 py-2.5 ring-1 ring-white/10">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-display text-lg font-semibold text-white">{s.value}</dd>
                    <dd className="mt-0.5 text-[11px] leading-snug text-white/60">{s.label}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Link href={milestone.href} onClick={close}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FFC83D] px-5 py-3 text-[14px] font-semibold text-[#3a0008] transition hover:-translate-y-0.5 hover:bg-[#ffd665]">
                  Get DCLM Present <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={communityUrl} target="_blank" rel="noopener noreferrer" onClick={close}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-5 py-3 text-[14px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/[0.14]">
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Join the community
                </a>
              </div>
              <button onClick={close} className="mt-4 w-full text-center text-[12.5px] text-white/50 underline-offset-4 hover:text-white/80 hover:underline">
                Continue to Eaglescroft
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
