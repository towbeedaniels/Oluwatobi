import { ArrowUpRight, Printer } from 'lucide-react'

import { site } from '../../data/site'
import { Lines } from '../components/motion'
import { asset } from '../lib/asset'

export function Contact() {
  return (
    <footer id="contact" className="print-contact relative scroll-mt-20 overflow-hidden bg-deep text-sand print-plain">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0" />
        <div className="absolute -bottom-[35%] right-[-10%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(180_73_31/0.32),transparent)] blur-3xl" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="relative mx-auto w-full max-w-[1320px] px-6 py-20 sm:px-10 sm:py-28">
        <div className="flex items-center justify-between gap-4 border-t border-sand/20 pt-4">
          <div className="flex items-center gap-4">
            <span className="label text-accent">07</span>
            <span className="label text-sand/50">Contact</span>
          </div>
          <img src={asset('logo.png')} alt="Daniels" width={359} height={80} className="no-print h-5 w-auto shrink-0 sm:h-6" />
        </div>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <Lines
              as="h2"
              className="print-contact-title font-display text-[clamp(44px,7.4vw,104px)]"
              lines={['Let’s make the', <>technology <span className="text-accent">hold up</span>.</>]}
            />
            <div className="mt-9 flex flex-wrap items-center gap-3 no-print">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-[9px] bg-accent px-6 text-[14px] font-medium text-bg transition-colors hover:bg-[#9c3d18]"
              >
                Email me
                <ArrowUpRight className="size-4" />
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-12 items-center gap-2 rounded-[9px] border border-sand/25 px-6 text-[14px] font-medium transition-colors hover:bg-sand hover:text-deep"
              >
                <Printer className="size-4" />
                Print résumé
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:pt-2">
            <div className="border-t border-sand/20 pt-4">
              <p className="label text-sand/45">Email</p>
              <a href={`mailto:${site.email}`} className="link-draw mt-3 inline-block text-[18px] text-sand">
                {site.email}
              </a>
            </div>
            <div className="border-t border-sand/20 pt-4">
              <p className="label text-sand/45">Phone</p>
              <a href={`tel:${site.phoneHref}`} className="link-draw mt-3 inline-block text-[18px] text-sand">
                {site.phone}
              </a>
            </div>
            <div className="border-t border-sand/20 pt-4">
              <p className="label text-sand/45">Elsewhere</p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {site.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-draw inline-flex items-center gap-1.5 text-[14px] text-sand/80 hover:text-sand"
                  >
                    {social.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ))}
              </div>
            </div>
            <div className="border-t border-sand/20 pt-4">
              <p className="label text-sand/45">Based in</p>
              <p className="mt-3 text-[14px] text-sand/80">{site.location} · WAT (GMT+1)</p>
            </div>
          </div>
        </div>

        <div className="no-print mt-16 flex flex-col gap-3 border-t border-sand/15 pt-6 text-[12px] text-sand/45 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="label text-sand/35">Digital transformation · IT management · Data protection</p>
        </div>
      </div>
    </footer>
  )
}
