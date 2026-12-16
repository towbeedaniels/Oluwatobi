import { testimonials } from '../../data/site'
import { Reveal } from '../components/motion'

export function Testimonials() {
  return (
    <section className="print-hide px-6 pb-20 sm:px-10 sm:pb-28">
      <div className="mx-auto w-full max-w-[1320px]">
        <Reveal className="relative overflow-hidden rounded-[20px] bg-deep px-6 py-14 text-sand print-plain sm:px-12 sm:py-16">
          <div aria-hidden className="grain pointer-events-none absolute inset-0" />
          <div className="relative">
            <div className="flex items-center gap-4 border-t border-sand/20 pt-4">
              <span className="label text-accent">06</span>
              <span className="label text-sand/50">Testimonials</span>
            </div>
            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
              {testimonials.map((testimonial, i) => (
                <figure key={testimonial.name} className={i === 1 ? 'md:border-l md:border-sand/15 md:pl-14' : ''}>
                  <blockquote>
                    <p className="font-editorial text-balance text-[23px] leading-[1.35] text-sand sm:text-[27px]">
                      “{testimonial.quote}”
                    </p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-full border border-sand/25 text-[12px] text-sand/70">
                      {testimonial.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')}
                    </span>
                    <span className="text-[13px] leading-tight">
                      <span className="block text-sand">{testimonial.name}</span>
                      <span className="block text-sand/50">{testimonial.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
