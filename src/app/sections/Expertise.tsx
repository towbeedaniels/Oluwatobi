import { expertise } from '../../data/site'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/motion'

export function Expertise() {
  return (
    <section id="expertise" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
        <SectionHead
          index="03"
          label="Expertise"
          title={['Breadth where it helps,', 'depth where it counts.']}
          aside="I would rather tell you what I have run than score myself out of a hundred."
        />

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
          {expertise.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.05} className="expertise-group border-t border-line-strong pt-4">
              <h3 className="label text-accent">{group.title}</h3>
              <ul className="mt-4 flex flex-col">
                {group.items.map((item) => (
                  <li key={item} className="border-b border-line/70 py-2.5 text-[14px] leading-snug text-ink/80">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
