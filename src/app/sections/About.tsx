import { about } from '../../data/site'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/motion'

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
        <SectionHead
          index="01"
          label="About"
          title={['A technologist who', 'reads the business', 'before the stack.']}
          aside={<>Five years and counting, mostly in financial services — where a wrong decision shows up in the numbers.</>}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.25fr)] lg:gap-20">
          <Reveal className="flex flex-col gap-10">
            <dl className="divide-y divide-line border-y border-line">
              {about.details.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[110px_1fr] gap-4 py-3.5">
                  <dt className="label pt-1 text-faint">{label}</dt>
                  <dd className="text-[14.5px] text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <p className="label text-muted">Certifications</p>
              <ul className="mt-4 flex flex-col gap-3">
                {about.certifications.map((cert) => (
                  <li key={cert.name} className="flex items-baseline justify-between gap-4 border-t border-line pt-3">
                    <span className="text-[14.5px]">{cert.name}</span>
                    <span className="text-[12.5px] tabular-nums text-faint">{cert.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="max-w-2xl">
            <p className="font-editorial text-[26px] leading-[1.3] text-ink sm:text-[32px]">{about.lead}</p>
            <div className="mt-8 flex flex-col gap-5 text-[15.5px] leading-relaxed text-muted">
              {about.paragraphs.map((paragraph, i) => (
                <p key={i} className={i === 0 ? 'text-ink/80' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
