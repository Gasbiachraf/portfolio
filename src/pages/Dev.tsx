import { ArrowDown, ArrowUpRight, Check, Download, Info } from 'lucide-react'
import { CONTACT, DEV_STACK, EARLIER_PROJECTS, SHOWCASES, SHOWCASE_STACK, TIMELINE, TV2M } from '../data/profile'
import { useI18n, useTitle } from '../i18n'
import { Contact } from '../components/Contact'
import { Timeline } from '../components/Timeline'
import { CodeWindow, GitHubIcon, Reveal } from '../components/ui'

export function Dev() {
  const { t, l } = useI18n()
  const d = t.dev
  useTitle(t.meta.dev)

  return (
    <>
      <section className="dotgrid border-b border-ink-line">
        <div className="container-x grid items-center gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="label animate-rise text-mint">{'</>'} {d.eyebrow}</p>
            <h1 className="display animate-rise mt-4 text-5xl text-balance [animation-delay:60ms] sm:text-7xl">{d.title}</h1>
            <p className="animate-rise mt-6 max-w-2xl text-[17px] leading-relaxed text-snow/80 [animation-delay:120ms]">{d.intro}</p>
            <div className="animate-rise mt-8 flex flex-wrap gap-3 [animation-delay:160ms]">
              <a href="#projets" className="btn-mint">
                {d.ctaProjects}
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a href={CONTACT.cvDev} download className="btn-dark">
                <Download className="size-4" aria-hidden="true" />
                {d.ctaCv}
              </a>
              <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="btn-dark">
                <GitHubIcon className="size-4" />
                GitHub
              </a>
            </div>
          </div>
          <CodeWindow className="animate-rise [animation-delay:200ms]" />
        </div>
      </section>

      <section className="container-x py-16" aria-labelledby="stack-title">
        <h2 id="stack-title" className="label text-mist">
          {d.stackTitle}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEV_STACK.map((g, i) => (
            <Reveal key={l(g.group)} delay={i * 60} className="card-ink p-5">
              <h3 className="font-semibold">{l(g.group)}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <li key={item} className="rounded-md bg-ink-3 px-2 py-1 font-mono text-xs text-snow/85">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="experience" className="container-x pb-20" aria-labelledby="experience-title">
        <p className="label text-mint">{d.experienceEyebrow}</p>
        <h2 id="experience-title" className="display mt-3 text-5xl sm:text-6xl">
          {TV2M.company}
        </h2>
        <Reveal className="card-ink mt-8 grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h3 className="text-xl font-semibold">{l(TV2M.role)}</h3>
            <dl className="mt-4 space-y-3">
              {TV2M.contracts.map((c) => (
                <div key={c.type.fr} className="border-s-2 border-mint/50 ps-3">
                  <dt className="font-medium">{l(c.type)}</dt>
                  <dd className="font-mono text-sm text-mist">{l(c.period)}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
              {TV2M.stack.map((s) => (
                <li key={s} className="rounded-md bg-ink-3 px-2 py-1 font-mono text-xs text-snow/85">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[17px] leading-relaxed text-snow/85">{l(TV2M.pitch)}</p>
            <ul className="mt-5 space-y-2 text-[15px] text-snow/85">
              {TV2M.points.map((p) => (
                <li key={p.fr} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true" />
                  {l(p)}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex gap-2 text-sm text-mist">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {d.experienceNote}
            </p>
          </div>
        </Reveal>
      </section>

      <section id="projets" className="container-x pb-20" aria-labelledby="showcase-title">
        <p className="label text-mint">{d.showcaseEyebrow}</p>
        <h2 id="showcase-title" className="display mt-3 max-w-3xl text-5xl text-balance sm:text-6xl">
          {d.showcaseTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-mist">{d.showcaseText}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
          {SHOWCASE_STACK.map((s) => (
            <li key={s} className="rounded-full border border-ink-line px-3 py-1 font-mono text-xs text-mist">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-12 space-y-8">
          {SHOWCASES.map((p, i) => (
            <Reveal as="article" key={p.id} className="card-ink grid overflow-hidden lg:grid-cols-[1.25fr_1fr]">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className={`group relative block overflow-hidden bg-ink ${i % 2 ? 'lg:order-2' : ''}`} tabIndex={-1} aria-hidden="true">
                <img
                  src={`/img/${p.image}-640.webp`}
                  srcSet={`/img/${p.image}-640.webp 640w, /img/${p.image}-1280.webp 1280w`}
                  sizes="(min-width: 1024px) 640px, 100vw"
                  alt=""
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                />
              </a>
              <div className="flex flex-col p-6 sm:p-8">
                <p className="label text-mist">
                  {String(i + 1).padStart(2, '0')} · {l(p.sector)}
                </p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-2 text-snow/80">{l(p.pitch)}</p>
                <ul className="mt-5 flex-1 space-y-2 text-[15px] text-snow/85">
                  {p.highlights.map((h) => (
                    <li key={h.fr} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true" />
                      {l(h)}
                    </li>
                  ))}
                </ul>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-mint mt-6 w-fit">
                  {d.visit}
                  <span className="sr-only"> — {p.name}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 flex gap-2 text-sm text-mist">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {d.showcaseNote}
        </p>
      </section>

      <section className="border-t border-ink-line bg-ink-2 py-20" aria-labelledby="earlier-title">
        <div className="container-x">
          <h2 id="earlier-title" className="display text-5xl">
            {d.earlierTitle}
          </h2>
          <p className="mt-3 text-mist">{d.earlierText}</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EARLIER_PROJECTS.map((p, i) => (
              <Reveal as="li" key={p.url} delay={(i % 3) * 60}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="group card-ink flex h-full flex-col overflow-hidden bg-ink transition hover:border-mint/50">
                  <img src={`/img/${p.image}.webp`} alt="" width={640} height={400} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top opacity-90 transition group-hover:opacity-100" />
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-semibold">{l(p.name)}</span>
                    <span className="mt-1 flex-1 text-sm text-mist">{l(p.text)}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-mint">
                      {p.code ? d.code : d.site}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-20" aria-labelledby="dev-path-title">
        <h2 id="dev-path-title" className="display mb-10 text-5xl">
          {d.pathTitle}
        </h2>
        <div className="max-w-2xl">
          <Timeline steps={TIMELINE.filter((s) => s.track === 'dev')} />
        </div>
      </section>

      <Contact defaultTopic="web" />
    </>
  )
}
