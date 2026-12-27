import { Fragment } from 'react'
import { Download, Mic, Plane, Presentation, BookOpen, CalendarDays, MapPin } from 'lucide-react'
import { CERTIFICATIONS, CONTACT, MECA_TOOLS, METHODS, ORGANISED, RAM, TALKS, THESIS, TIMELINE, type TalkKind } from '../data/profile'
import { useI18n, useTitle } from '../i18n'
import { Contact } from '../components/Contact'
import { FgmExplainer } from '../components/FgmExplainer'
import { Timeline } from '../components/Timeline'
import { LinkedInIcon, OrcidIcon, PlateSketch, Reveal } from '../components/ui'

const KIND_ICON: Record<TalkKind, typeof Mic> = { oral: Mic, poster: Presentation, chapter: BookOpen }

/** Bold the author's own name in an author list. */
function Authors({ list }: { list: string }) {
  const parts = list.split('A. Gasbi')
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && <strong className="font-semibold text-navy">A. Gasbi</strong>}
        </Fragment>
      ))}
    </>
  )
}

export function Meca() {
  const { t, l } = useI18n()
  const m = t.meca
  useTitle(t.meta.meca)

  return (
    <div className="theme-paper bg-paper text-navy">
      <section className="blueprint border-b border-paper-line">
        <div className="container-x grid items-center gap-10 pt-14 pb-16 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="label animate-rise text-copper">⚙ {m.eyebrow}</p>
            <h1 className="display animate-rise mt-4 text-5xl text-balance [animation-delay:60ms] sm:text-7xl">{m.title}</h1>
            <p className="animate-rise mt-6 max-w-2xl text-[17px] leading-relaxed text-navy/80 [animation-delay:120ms]">{m.intro}</p>
            <div className="animate-rise mt-8 flex flex-wrap gap-3 [animation-delay:160ms]">
              <a href={CONTACT.orcid} target="_blank" rel="noopener noreferrer" className="btn-navy">
                <OrcidIcon className="size-4" />
                {m.ctaOrcid}
              </a>
              <a href={CONTACT.cvMeca} download className="btn-paper">
                <Download className="size-4" aria-hidden="true" />
                {m.ctaCv}
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="btn-paper">
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            </div>
          </div>
          <figure className="animate-rise relative [animation-delay:200ms]" aria-hidden="true">
            <PlateSketch className="w-full text-navy" amplitude={42} />
            <figcaption className="absolute end-2 bottom-0 font-mono text-[11px] text-slate">w(x, y) = W · sin(πx/a) · sin(πy/b)</figcaption>
          </figure>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20" aria-labelledby="thesis-title">
        <Reveal className="card-paper bg-paper-2/60 p-6 sm:p-10">
          <p className="label text-copper">{m.thesisEyebrow}</p>
          <h2 id="thesis-title" className="display mt-3 text-4xl text-balance sm:text-5xl">
            {l(THESIS.title)}
          </h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-navy/85">{l(THESIS.summary)}</p>
          <dl className="mt-8 grid gap-5 border-t border-paper-line pt-6 sm:grid-cols-3">
            <div>
              <dt className="label text-slate">{m.lab}</dt>
              <dd className="mt-1 font-medium">{l(THESIS.lab)}</dd>
            </div>
            <div>
              <dt className="label text-slate">{m.school}</dt>
              <dd className="mt-1 font-medium">{l(THESIS.school)}</dd>
            </div>
            <div>
              <dt className="label text-slate">{m.status}</dt>
              <dd className="mt-1 font-medium">{l(THESIS.doctoral)}</dd>
            </div>
          </dl>
        </Reveal>

        <h3 className="label mt-14 text-slate">{m.methodsTitle}</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METHODS.map((x, i) => (
            <Reveal as="li" key={x.name.fr} delay={i * 60} className="card-paper p-5">
              <span className="font-mono text-xs text-copper">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-1 font-semibold">{l(x.name)}</p>
              <p className="mt-1.5 text-sm text-slate">{l(x.text)}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="blueprint border-y border-paper-line py-16 sm:py-20" aria-labelledby="fgm-title">
        <div className="container-x">
          <p className="label text-copper">{m.fgmEyebrow}</p>
          <h2 id="fgm-title" className="display mt-3 text-5xl">
            {m.fgmTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-navy/80">{m.fgmText}</p>
          <div className="mt-8">
            <FgmExplainer />
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20" aria-labelledby="talks-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <p className="label text-copper">{m.talksEyebrow}</p>
            <h2 id="talks-title" className="display mt-3 text-5xl">
              {m.talksTitle}
            </h2>
          </div>
          <figure className="overflow-hidden rounded-xl border border-paper-line shadow-sm">
            <img src="/img/poster-iocm-2025.webp" alt={m.posterAlt} width={1200} height={646} loading="lazy" className="w-full" />
          </figure>
        </div>
        <ol className="mt-10 divide-y divide-paper-line border-y border-paper-line">
          {TALKS.map((talk) => {
            const Icon = KIND_ICON[talk.kind]
            return (
              <Reveal as="li" key={talk.date + talk.event} className="grid gap-3 py-6 md:grid-cols-[180px_1fr] md:gap-8">
                <div className="text-sm">
                  <p className="flex items-center gap-1.5 font-mono text-copper">
                    <CalendarDays className="size-3.5" aria-hidden="true" />
                    {l(talk.dateLabel)}
                  </p>
                  <p className="mt-1 font-semibold">{talk.event}</p>
                  <p className="flex items-center gap-1 text-slate">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {l(talk.place)}
                  </p>
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-navy/5 px-2.5 py-1 text-xs font-medium text-navy-2">
                    <Icon className="size-3.5" aria-hidden="true" />
                    {m.kinds[talk.kind]}
                  </p>
                  <p className="mt-2 font-serif text-[1.4rem] leading-snug" lang={talk.title.startsWith('Analyse') ? 'fr' : 'en'}>
                    {talk.title}
                  </p>
                  <p className="mt-1.5 text-sm text-slate">
                    <Authors list={talk.authors} /> · {l(talk.eventLong)}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </section>

      <section className="border-t border-paper-line bg-paper-2/50 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="display text-4xl">{m.experienceTitle}</h2>
            <Reveal className="card-paper mt-6 p-6">
              <p className="flex items-center gap-2 font-semibold">
                <Plane className="size-4 text-copper" aria-hidden="true" />
                {RAM.company}
              </p>
              <p className="text-sm text-slate">
                {l(RAM.role)} · {l(RAM.period)}
              </p>
              <ul className="mt-4 list-disc space-y-1.5 ps-5 text-[15px] text-navy/85 marker:text-copper">
                {RAM.points.map((p) => (
                  <li key={p.fr}>{l(p)}</li>
                ))}
              </ul>
            </Reveal>
            <h2 className="display mt-12 text-4xl">{m.organisedTitle}</h2>
            <ul className="mt-6 space-y-3">
              {ORGANISED.map((o) => (
                <li key={o.title.fr} className="card-paper p-5">
                  <p className="font-mono text-xs text-copper">{l(o.date)}</p>
                  <p className="mt-1 font-medium">{l(o.title)}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-4xl">{m.toolsTitle}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {MECA_TOOLS.map((tool) => (
                <li key={tool} className="rounded-md border border-navy/20 bg-paper px-3 py-1.5 font-mono text-sm">
                  {tool}
                </li>
              ))}
            </ul>
            <h2 className="display mt-12 text-4xl">{m.certTitle}</h2>
            <ul className="mt-6 space-y-3">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title.fr} className="card-paper p-5">
                  <p className="font-medium">{l(c.title)}</p>
                  <p className="text-sm text-slate">
                    {c.org} · {c.date}
                  </p>
                </li>
              ))}
            </ul>
            <h2 className="display mt-12 text-4xl">{m.pathTitle}</h2>
            <div className="mt-8">
              <Timeline steps={TIMELINE.filter((s) => s.track === 'meca')} tone="paper" />
            </div>
          </div>
        </div>
      </section>

      <Contact defaultTopic="research" />
    </div>
  )
}
