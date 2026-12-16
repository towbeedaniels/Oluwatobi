import { ArrowDown, Printer } from 'lucide-react'
import { motion } from 'motion/react'

import { capabilities, site, stats } from '../../data/site'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section id="top" className="print-hero relative isolate overflow-hidden bg-deep text-sand print-plain">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0" />
        <div className="absolute -top-[30%] right-[-8%] h-[80%] w-[58%] rounded-full bg-[radial-gradient(closest-side,rgb(180_73_31/0.42),transparent)] blur-3xl" />
        <div className="absolute bottom-[-25%] left-[-12%] h-[70%] w-[52%] rounded-full bg-[radial-gradient(closest-side,rgb(66_100_80/0.42),transparent)] blur-3xl" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="print-hero-inner relative mx-auto flex min-h-[100svh] w-full max-w-[1320px] flex-col justify-between px-6 pb-8 pt-28 sm:px-10 sm:pb-10 sm:pt-32">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <p className="label text-sand/55">{site.location}</p>
        </div>

        <div className="mt-14">
          <h1 className="font-display text-[clamp(58px,13.8vw,196px)]">
            {['Oluwatobi', 'Daniels'].map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.05em] -mb-[0.05em]">
                <motion.span
                  className="block"
                  initial={{ y: '108%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.15, delay: 0.15 + i * 0.1, ease }}
                >
                  {word}
                  {i === 1 && <span className="text-accent">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="mt-10 grid gap-8 border-t border-sand/15 pt-8 sm:mt-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16"
          >
            <div>
              <p className="max-w-lg text-[15px] leading-snug text-sand sm:text-[18px]">{site.role}</p>
              <p className="mt-3 max-w-xl text-pretty text-[14.5px] leading-relaxed text-sand/60 sm:text-[15.5px]">
                {site.intro}
              </p>
              <p className="mt-2 hidden text-[14px] text-sand/60 print:block">
                {site.email} · {site.phone} · linkedin.com/in/oluwatobi-daniel-sodiya
              </p>
            </div>
            <div className="flex flex-wrap gap-3 no-print lg:justify-end">
              <a
                href="#experience"
                className="inline-flex h-11 items-center gap-2 rounded-[9px] bg-accent px-5 text-[13.5px] font-medium text-bg transition-colors hover:bg-[#9c3d18]"
              >
                View experience
                <ArrowDown className="size-3.5" />
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-11 items-center gap-2 rounded-[9px] border border-sand/25 px-5 text-[13.5px] font-medium text-sand transition-colors hover:bg-sand hover:text-deep"
              >
                <Printer className="size-3.5" />
                Print résumé
              </button>
            </div>
          </motion.div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-sand/15 pt-8 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75 + i * 0.07, ease }}
            >
              <dt className="font-display text-[38px] leading-none sm:text-[46px]">{stat.value}</dt>
              <dd className="mt-2.5 text-[12px] text-sand/55">{stat.label}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Capabilities() {
  return (
    <div className="overflow-hidden bg-accent py-3.5 text-bg no-print" aria-hidden>
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[...capabilities, ...capabilities].map((item, i) => (
          <span key={i} className="label flex items-center gap-8">
            {item}
            <span className="size-1 rotate-45 bg-bg/55" />
          </span>
        ))}
      </div>
    </div>
  )
}
