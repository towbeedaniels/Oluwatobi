import type { ReactNode } from 'react'

import { Lines } from './motion'

export function SectionHead({
  index,
  label,
  title,
  aside,
}: {
  index: string
  label: string
  title: ReactNode[]
  aside?: ReactNode
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] lg:gap-16">
      <div className="flex flex-col gap-7">
        <div className="flex items-center gap-4 border-t border-line pt-4">
          <span className="label text-accent">{index}</span>
          <span className="label text-muted">{label}</span>
        </div>
        {aside ? <div className="max-w-xs text-pretty text-[15px] leading-relaxed text-muted">{aside}</div> : null}
      </div>
      <Lines as="h2" lines={title} className="font-display text-balance text-[clamp(32px,4.4vw,58px)]" />
    </div>
  )
}
