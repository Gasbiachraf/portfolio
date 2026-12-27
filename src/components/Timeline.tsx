import { Code2, Cog } from 'lucide-react'
import type { Step } from '../data/profile'
import { useI18n } from '../i18n'
import { Reveal } from './ui'

/** Two-track timeline: dev on one side, mechanics on the other, joined by an FGM gradient spine. */
export function Timeline({ steps, tone = 'ink' }: { steps: Step[]; tone?: 'ink' | 'paper' }) {
  const { t, l } = useI18n()
  const paper = tone === 'paper'
  const both = new Set(steps.map((s) => s.track)).size > 1
  return (
    <ol className="relative">
      <div className={`absolute top-2 bottom-2 w-px ${both ? 'bg-fgm start-[11px] md:start-1/2' : paper ? 'start-[11px] bg-navy/25' : 'start-[11px] bg-ink-line'}`} style={both ? { backgroundImage: 'linear-gradient(180deg, var(--color-mint), var(--color-copper-2))' } : undefined} aria-hidden="true" />
      {steps.map((s, i) => {
        const dev = s.track === 'dev'
        const left = both && dev
        return (
          <Reveal as="li" key={`${s.period}-${i}`} className={`relative mb-8 ps-10 last:mb-0 ${both ? 'md:w-1/2 md:ps-0' : ''} ${both ? (left ? 'md:pe-10 md:text-end' : 'md:ms-[50%] md:ps-10') : ''}`}>
            <span
              className={`absolute top-1 start-0 grid size-6 place-items-center rounded-full ring-4 ${paper ? 'ring-paper' : 'ring-ink'} ${dev ? 'bg-mint text-ink' : 'bg-copper-2 text-ink'} ${both ? (left ? 'md:start-auto md:-end-3' : 'md:-start-3') : ''}`}
              aria-hidden="true"
            >
              {dev ? <Code2 className="size-3.5" /> : <Cog className="size-3.5" />}
            </span>
            <p className={`label ${dev ? (paper ? 'text-navy-2' : 'text-mint') : paper ? 'text-copper' : 'text-copper-2'}`}>
              {s.period}
              <span className="sr-only"> — {dev ? t.home.legendDev : t.home.legendMeca}</span>
            </p>
            <h3 className={`mt-1 text-lg font-semibold ${paper ? 'text-navy' : ''}`}>{l(s.title)}</h3>
            <p className={`text-sm ${paper ? 'text-slate' : 'text-mist'}`}>{l(s.place)}</p>
            {s.text && <p className={`mt-1.5 text-[15px] ${paper ? 'text-navy/80' : 'text-snow/75'}`}>{l(s.text)}</p>}
          </Reveal>
        )
      })}
    </ol>
  )
}
