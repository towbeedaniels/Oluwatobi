import { Menu, Printer, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { site } from '../../data/site'
import { asset } from '../lib/asset'
import { cx } from '../lib/cx'

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      let current = ''
      for (const { href } of links) {
        const el = document.getElementById(href.slice(1))
        if (el && el.getBoundingClientRect().top <= 160) current = href
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 no-print transition-colors duration-300',
        solid ? 'border-b border-line bg-bg/90 text-ink backdrop-blur-md' : 'text-sand',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-6 px-6 sm:h-[72px] sm:px-10">
        <a
          href="#top"
          aria-label={`${site.name} — back to top`}
          className="flex shrink-0 items-center"
          onClick={() => setOpen(false)}
        >
          <span className="inline-flex h-10 items-center rounded-[8px] bg-deep px-2.5 ring-1 ring-sand/15">
            <img src={asset('logo.png')} alt="" width={359} height={80} className="h-[19px] w-auto" />
          </span>
        </a>

        <nav className="hidden items-center gap-5 md:flex lg:gap-7" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cx(
                'text-[13.5px] transition-colors',
                active === link.href
                  ? solid
                    ? 'text-accent'
                    : 'text-sand'
                  : solid
                    ? 'text-muted hover:text-ink'
                    : 'text-sand/60 hover:text-sand',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className={cx(
              'hidden h-9 items-center gap-2 rounded-[8px] border px-3.5 text-[12.5px] font-medium transition-colors sm:inline-flex',
              solid
                ? 'border-ink/20 hover:bg-ink hover:text-bg'
                : 'border-sand/25 text-sand hover:bg-sand hover:text-deep',
            )}
          >
            <Printer className="size-3.5" />
            Résumé
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={cx(
              'grid size-9 place-items-center rounded-[8px] border transition-colors md:hidden',
              solid ? 'border-ink/20' : 'border-sand/25',
            )}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-bg px-6 pb-8 pt-6 text-ink md:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-line py-3.5"
              >
                <span className="font-display text-[26px]">{link.label}</span>
                <span className="label text-faint">0{i + 1}</span>
              </a>
            ))}
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13.5px]">
            <a href={`mailto:${site.email}`} className="link-draw text-accent">
              {site.email}
            </a>
            <a href={`tel:${site.phoneHref}`} className="text-muted">
              {site.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
