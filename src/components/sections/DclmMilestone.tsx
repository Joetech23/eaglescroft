import Link from 'next/link'
import { ArrowRight, Heart } from 'lucide-react'
import { communityUrl, milestone } from '@/lib/announcement'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'

/** Home-page thank-you notice for the DCLM Present milestone. */
export default function DclmMilestone() {
  return (
    <section aria-labelledby="dclm-milestone-h" className="px-4 py-14 sm:px-7 md:py-20">
      <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[32px] text-white"
        style={{ background: 'linear-gradient(120deg,#8F0214 0%,#5c0110 45%,#0b1530 100%)' }}>
        <div aria-hidden className="bg-dots-dark pointer-events-none absolute inset-0 opacity-30" />
        <div aria-hidden className="pointer-events-none absolute -left-20 -top-28 h-80 w-80 rounded-full"
          style={{ background: 'radial-gradient(closest-side,rgba(255,200,61,0.28),transparent)' }} />

        <div className="relative grid gap-10 px-6 py-10 sm:px-10 md:grid-cols-[1.3fr_1fr] md:items-center md:px-14 md:py-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FFC83D] ring-1 ring-white/15">
              <Heart className="h-3.5 w-3.5 fill-current" /> {milestone.eyebrow} · {milestone.product}
            </span>
            <h2 id="dclm-milestone-h" className="mt-5 font-display font-semibold leading-[1.05] tracking-tight" style={{ fontSize: 'clamp(2rem,4.4vw,3rem)' }}>
              <span className="text-[#FFC83D]">100+</span> churches in just days.
            </h2>
            <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-white/80">{milestone.body}</p>
            <p className="mt-3 max-w-[560px] text-[14px] leading-relaxed text-white/60">{milestone.productLine}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={milestone.href}
                className="inline-flex items-center gap-2 rounded-full bg-[#FFC83D] px-6 py-3.5 text-[14.5px] font-semibold text-[#3a0008] transition hover:-translate-y-0.5 hover:bg-[#ffd665]">
                Get DCLM Present free <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={communityUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-6 py-3.5 text-[14.5px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/[0.14]">
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Join the WhatsApp community
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-3 md:grid-cols-1">
            {milestone.stats.map((s) => (
              <div key={s.label} className="rounded-3xl bg-white/[0.07] px-4 py-4 ring-1 ring-white/10 md:px-6 md:py-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold md:text-4xl">{s.value}</dd>
                <dd className="mt-1 text-[12px] leading-snug text-white/60 md:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
