import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { LANGS, useI18n, type Lang } from '../i18n'
import { CONTACT } from '../data/profile'
import { GitHubIcon, LinkedInIcon, OrcidIcon } from './ui'

function Logo() {
  const { t, path } = useI18n()
  return (
    <Link to={path()} className="group flex items-center gap-3" aria-label={`Achraf Gasbi — ${t.nav.home}`}>
      <span className="bg-fgm grid size-9 place-items-center rounded-lg font-mono text-sm font-semibold text-ink">AG</span>
      <span className="leading-tight">
        <span className="block font-semibold tracking-tight">Achraf Gasbi</span>
        <span className="block font-mono text-[10.5px] tracking-wide text-mist">code · mécanique</span>
      </span>
    </Link>
  )
}

function LangSwitch() {
  const { lang, t } = useI18n()
  const { pathname, hash } = useLocation()
  const swap = (to: Lang) => pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${to}`) + hash
  return (
    <nav aria-label={t.nav.language} className="flex rounded-full border border-ink-line p-0.5 font-mono text-xs">
      {LANGS.map((code) => (
        <Link
          key={code}
          to={swap(code)}
          lang={code}
          hrefLang={code}
          aria-current={code === lang ? 'true' : undefined}
          className={`grid h-8 min-w-9 place-items-center rounded-full px-2 uppercase transition ${code === lang ? 'bg-snow text-ink' : 'text-mist hover:text-snow'}`}
        >
          {code}
        </Link>
      ))}
    </nav>
  )
}

function Header() {
  const { t, path } = useI18n()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  const links = [
    { to: path('/dev'), label: t.nav.dev, dot: 'bg-mint' },
    { to: path('/meca'), label: t.nav.meca, dot: 'bg-copper-2' },
    { to: '#contact', label: t.nav.contact, dot: '' },
  ]

  const item = (link: (typeof links)[number], mobile = false) => {
    const cls = mobile ? 'flex items-center gap-3 rounded-xl px-3 py-3 text-lg hover:bg-ink-3' : 'flex items-center gap-2 rounded-full px-3.5 py-2 text-[15px] transition'
    const inner = (
      <>
        {link.dot && <span className={`size-2 rounded-full ${link.dot}`} aria-hidden="true" />}
        {link.label}
      </>
    )
    return link.to.startsWith('#') ? (
      <a key={link.to} href={link.to} onClick={() => setOpen(false)} className={`${cls} text-snow/80 hover:text-snow`}>
        {inner}
      </a>
    ) : (
      <NavLink key={link.to} to={link.to} className={({ isActive }) => `${cls} ${isActive ? 'bg-ink-3 text-snow' : 'text-snow/80 hover:text-snow'}`}>
        {inner}
      </NavLink>
    )
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink-line/70 bg-ink/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label={t.nav.main} className="hidden items-center gap-1 md:flex">
          {links.map((l) => item(l))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.close : t.nav.menu}
            className="grid size-10 place-items-center rounded-full border border-ink-line md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label={t.nav.main} className="container-x flex flex-col border-t border-ink-line py-2 md:hidden">
          {links.map((l) => item(l, true))}
        </nav>
      )}
    </header>
  )
}

export function SocialLinks({ className = '' }: { className?: string }) {
  const items = [
    { href: CONTACT.linkedin, label: 'LinkedIn', icon: <LinkedInIcon /> },
    { href: CONTACT.github, label: 'GitHub', icon: <GitHubIcon /> },
    { href: CONTACT.orcid, label: 'ORCID', icon: <OrcidIcon /> },
  ]
  return (
    <ul className={`flex gap-2 ${className}`}>
      {items.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label} className="grid size-10 place-items-center rounded-full border border-ink-line text-snow/80 transition hover:border-mist hover:text-snow">
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  )
}

function Footer() {
  const { t } = useI18n()
  return (
    <footer className="border-t border-ink-line">
      <div className="bg-fgm h-px opacity-70" aria-hidden="true" />
      <div className="container-x flex flex-col items-start justify-between gap-5 py-8 text-sm text-mist sm:flex-row sm:items-center">
        <div>
          <p>© {new Date().getFullYear()} Achraf Gasbi</p>
          <p className="mt-1 text-xs">{t.footer.built}</p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      // Not returned: it is a Promise in recent browsers, and React would call it as a cleanup function.
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export function Layout({ children }: { children?: ReactNode }) {
  const { t } = useI18n()
  return (
    <>
      <ScrollManager />
      <a href="#main" className="sr-only z-50 rounded-full bg-mint px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:start-3 focus:top-3">
        {t.nav.skip}
      </a>
      <Header />
      <main id="main">{children ?? <Outlet />}</main>
      <Footer />
    </>
  )
}
