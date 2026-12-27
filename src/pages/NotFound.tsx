import { Link } from 'react-router-dom'
import { useI18n, useTitle } from '../i18n'

export function NotFound() {
  const { t, path } = useI18n()
  useTitle(t.meta.notFound)
  return (
    <section className="dotgrid">
      <div className="container-x py-28 text-center">
        <p className="display text-[8rem] leading-none">
          <span className="text-fgm">404</span>
        </p>
        <h1 className="mt-4 text-3xl font-semibold">{t.notFound.title}</h1>
        <p className="mt-3 text-mist">{t.notFound.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to={path('/dev')} className="btn-mint">
            {'</>'} {t.nav.dev}
          </Link>
          <Link to={path('/meca')} className="btn-dark">
            ⚙ {t.nav.meca}
          </Link>
        </div>
      </div>
    </section>
  )
}
