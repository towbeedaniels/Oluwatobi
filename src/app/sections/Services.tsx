import { ArrowUpRight } from 'lucide-react'

import { services, site } from '../../data/site'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/motion'

export function Services() {
  return (
    <section id="services" className="print-hide scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
        <SectionHead
          index="05"
          label="Services"
          title={['How I can help', 'your organisation.']}
          aside="Engagements usually start with a problem, not a technology. The list below is what I can own end to end."
        />

        <div className="mt-14 grid gap-x-10 gap-y-2 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 2) * 0.05} className="border-t border-line-strong py-7">
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="font-display text-[27px]">{service.title}</h3>
                <span className="label text-faint">0{i + 1}</span>
              </div>
              <p className="mt-2.5 max-w-sm text-[14px] leading-relaxed text-muted">{service.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {service.items.map((item) => (
                  <li key={item} className="text-[13px] text-ink/75">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12 flex flex-col gap-4 rounded-[14px] border border-line bg-surface/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-[24px]">Not sure where to start?</p>
            <p className="mt-1 text-[14px] text-muted">A short call is usually enough to find the real problem.</p>
          </div>
          <a
            href={`mailto:${site.email}?subject=Consulting%20enquiry`}
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-[9px] bg-ink px-5 text-[13px] font-medium text-bg transition-colors hover:bg-deep-soft sm:self-auto no-print"
          >
            Start a conversation
            <ArrowUpRight className="size-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
