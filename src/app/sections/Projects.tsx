import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

import { projects, type ProjectCategory } from '../../data/site'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/motion'
import { cx } from '../lib/cx'

const filters: Array<'All' | ProjectCategory> = ['All', 'Management', 'Infrastructure', 'Security', 'Web']

export function Projects() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="print-hide scroll-mt-20 border-t border-line bg-surface/60 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
        <SectionHead
          index="04"
          label="Selected work"
          title={['Projects measured', 'by what changed.']}
          aside="Platforms, infrastructure and sites — each one with a number attached to it."
        />

        <div className="mt-12 flex flex-wrap items-center gap-2 no-print" role="group" aria-label="Filter projects">
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={filter === option}
              className={cx(
                'h-8 rounded-full border px-4 text-[12.5px] transition-colors',
                filter === option
                  ? 'border-ink bg-ink text-bg'
                  : 'border-line-strong text-muted hover:border-ink hover:text-ink',
              )}
            >
              {option}
              <span className="ml-2 text-[11px] tabular-nums opacity-50">
                {option === 'All' ? projects.length : projects.filter((p) => p.category === option).length}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 0.05}>
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-full flex-col rounded-[14px] border border-line bg-bg p-6 transition-colors hover:border-line-strong hover:bg-[#faf8f3] sm:p-7"
                >
                  <ProjectBody project={project} />
                </a>
              ) : (
                <article className="print-break-avoid flex h-full flex-col rounded-[14px] border border-line bg-bg p-6 sm:p-7">
                  <ProjectBody project={project} />
                </article>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectBody({ project }: { project: (typeof projects)[number] }) {
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <span className="label text-accent">{project.context}</span>
        <span className="label text-faint">{project.category}</span>
      </div>
      <h3 className="font-display mt-5 text-balance text-[25px] leading-[1.05] sm:text-[27px]">{project.title}</h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{project.description}</p>
      <p className="font-editorial mt-6 text-[21px] italic text-ink">{project.metric}</p>
      <div className="mt-6 flex flex-1 flex-col justify-end">
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-[11.5px] text-muted">
              {tag}
            </li>
          ))}
        </ul>
        {project.href && (
          <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
            Visit site
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </>
  )
}
