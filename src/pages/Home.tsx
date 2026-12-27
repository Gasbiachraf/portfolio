import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { TIMELINE } from '../data/profile'
import { useI18n, useTitle } from '../i18n'
import { Contact } from '../components/Contact'
import { Timeline } from '../components/Timeline'
import { CodeWindow, PlateSketch, Reveal } from '../components/ui'

function Hero() {
  const { t } = useI18n()
  const h = t.home
  return (
    <section className="dotgrid relative overflow-hidden">
      <div className="container-x grid items-center gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
        <div>
          <p className="label animate-rise text-mist">{h.kicker}</p>
          <p className="animate-rise mt-6 text-lg text-mist [animation-delay:40ms]">{h.hello}</p>
          <h1 className="display animate-rise text-[4.2rem] [animation-delay:80ms] sm:text-[6.5rem] lg:text-[7.4rem]">Achraf Gasbi</h1>
          <p className="animate-rise mt-4 text-xl font-medium [animation-delay:120ms] sm:text-2xl">
            <span className="text-mint">{h.role1}</span>
            <span className="text-mist"> & </span>
            <span className="text-copper-2">{h.role2}</span>
          </p>
          <p className="animate-rise mt-6 max-w-xl text-[17px] leading-relaxed text-snow/80 [animation-delay:160ms]">{h.intro}</p>
          <figure className="animate-rise mt-10 max-w-xl [animation-delay:200ms]">
            <div className="bg-fgm h-2.5 rounded-full" aria-hidden="true" />
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-xs text-mist">
              <span className="text-mint">{'</>'}</span>
              <span className="text-center italic">{h.fgmCaption}</span>
              <span className="text-copper-2">⚙</span>
            </figcaption>
          </figure>
        </div>

        <div className="animate-rise relative mx-auto w-full max-w-sm [animation-delay:120ms] lg:max-w-none">
          <div className="absolute inset-x-0 top-[12%] bottom-0 overflow-hidden rounded-[2rem] border border-ink-line" aria-hidden="true">
            <div className="absolute inset-y-0 start-0 w-1/2 bg-ink-2" />
            <div className="blueprint absolute inset-y-0 end-0 w-1/2" />
          </div>
          <img
            src="/img/achraf-480.webp"
            srcSet="/img/achraf-480.webp 480w, /img/achraf-960.webp 960w"
            sizes="(min-width: 1024px) 442px, (min-width: 420px) 384px, 92vw"
            alt={h.portraitAlt}
            width={480}
            height={640}
            fetchPriority="high"
            className="relative block h-auto w-full rounded-b-[2rem]"
          />
          <div className="pointer-events-none absolute inset-x-0 top-[12%] bottom-0 overflow-hidden rounded-[2rem]" aria-hidden="true">
            <div className="bg-fgm absolute inset-x-0 bottom-0 h-1.5" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Doors() {
  const { t, path } = useI18n()
  const d = t.home.doors
  return (
    <section className="container-x pb-20" aria-labelledby="doors-title">
      <h2 id="doors-title" className="label mb-6 text-center text-mist">
        {t.home.choose}
      </h2>
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <Link to={path('/dev')} className="group card-ink relative flex h-full flex-col overflow-hidden p-7 transition hover:border-mint/60 sm:p-9">
            <span className="label w-fit rounded-full border border-mint/40 px-3 py-1 text-mint">{'</>'} {d.dev.label}</span>
            <h3 className="display mt-5 text-5xl">{d.dev.title}</h3>
            <p className="mt-3 max-w-md text-mist">{d.dev.text}</p>
            <ul className="mt-5 space-y-2 text-[15px]">
              {d.dev.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
            <CodeWindow className="mt-8 -mb-14 translate-x-6 transition duration-500 group-hover:-translate-y-2 sm:translate-x-12" />
            <span className="btn-mint absolute end-6 bottom-6 shadow-lg">
              {d.dev.cta}
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
        <Reveal delay={100}>
          <Link to={path('/meca')} className="group theme-paper blueprint relative flex h-full flex-col overflow-hidden rounded-2xl border border-paper-line p-7 text-navy transition hover:border-copper/60 sm:p-9">
            <span className="label w-fit rounded-full border border-copper/40 px-3 py-1 text-copper">⚙ {d.meca.label}</span>
            <h3 className="display mt-5 text-5xl">{d.meca.title}</h3>
            <p className="mt-3 max-w-md text-slate">{d.meca.text}</p>
            <ul className="mt-5 space-y-2 text-[15px]">
              {d.meca.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-copper" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
            <PlateSketch className="mt-4 -mb-10 w-full max-w-md self-end text-navy/70 transition duration-500 group-hover:-translate-y-2" />
            <span className="btn-navy absolute end-6 bottom-6 shadow-lg">
              {d.meca.cta}
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Facts() {
  const { t } = useI18n()
  return (
    <section className="border-y border-ink-line bg-ink-2" aria-labelledby="facts-title">
      <h2 id="facts-title" className="sr-only">
        {t.home.factsTitle}
      </h2>
      <dl className="container-x grid grid-cols-2 gap-px lg:grid-cols-4">
        {t.home.facts.map((f) => (
          <div key={f.label} className="py-7">
            <dt className="label text-mist">{f.label}</dt>
            <dd className="mt-1.5 text-lg font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Journey() {
  const { t } = useI18n()
  return (
    <section className="container-x py-20 sm:py-28" aria-labelledby="journey-title">
      <div className="mb-12 text-center">
        <p className="label text-mist">{t.home.timelineEyebrow}</p>
        <h2 id="journey-title" className="display mt-3 text-5xl sm:text-6xl">
          {t.home.timelineTitle}
        </h2>
        <p className="mt-4 flex justify-center gap-5 text-sm text-mist">
          <span className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-mint" aria-hidden="true" />
            {t.home.legendDev}
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-copper-2" aria-hidden="true" />
            {t.home.legendMeca}
          </span>
        </p>
      </div>
      <div className="mx-auto max-w-4xl">
        <Timeline steps={TIMELINE} />
      </div>
    </section>
  )
}

export function Home() {
  const { t } = useI18n()
  useTitle(t.meta.home)
  return (
    <>
      <Hero />
      <Doors />
      <Facts />
      <Journey />
      <Contact />
    </>
  )
}
