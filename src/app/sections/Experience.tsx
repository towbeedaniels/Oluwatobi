import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'

import { experience } from '../../data/site'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/motion'
import { cx } from '../lib/cx'

export function Experience() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="experience" className="scroll-mt-20 border-t border-line bg-surface/60 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
        <SectionHead
          index="02"
          label="Experience"
          title={['Roles with receipts,', 'not just titles.']}
          aside="Five years across banking, consulting and product work. The details are the point."
        />

        <div className="mt-14 border-t border-line-strong">
          {experience.map((role, i) => {
            const isOpen = open === i
            const panelId = `role-panel-${i}`
            return (
              <div key={role.role} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group grid w-full grid-cols-[1fr_auto] items-start gap-6 py-7 text-left sm:grid-cols-[150px_1fr_auto] sm:gap-10"
                  >
                    <span className="hidden pt-1.5 text-[12.5px] tabular-nums text-faint sm:block">{role.period}</span>
                    <span className="block">
                      <span
                        className={cx(
                          'font-display block text-[25px] transition-colors sm:text-[32px]',
                          isOpen ? 'text-ink' : 'text-ink/65 group-hover:text-ink',
                        )}
                      >
                        {role.role}
                      </span>
                      <span className="mt-2 flex flex-col gap-1 text-[13.5px] text-muted sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 sm:gap-y-1">
                        <span className="text-accent">{role.company}</span>
                        <span className="flex items-baseline gap-x-3">
                          <span>{role.location}</span>
                          <span className="text-faint sm:hidden">·</span>
                          <span className="sm:hidden">{role.period}</span>
                        </span>
                      </span>
                    </span>
                    <span
                      className={cx(
                        'no-print mt-1 grid size-9 shrink-0 place-items-center rounded-full border transition-colors',
                        isOpen ? 'border-ink bg-ink text-bg' : 'border-line-strong text-muted group-hover:border-ink group-hover:text-ink',
                      )}
                      aria-hidden
                    >
                      {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  className={cx(
                    'exp-panel grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="pb-9 sm:pl-[190px]">
                      <ul className="grid gap-x-10 gap-y-3 text-[14.5px] leading-relaxed text-ink/75 lg:grid-cols-2">
                        {role.points.map((point) => (
                          <li key={point} className="flex gap-3 break-inside-avoid">
                            <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted no-print">
          <span>Full résumé available on request.</span>
          <a href="#contact" className="link-draw text-accent">
            Get in touch
          </a>
        </Reveal>
      </div>
    </section>
  )
}
