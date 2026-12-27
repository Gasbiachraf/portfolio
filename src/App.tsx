import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { I18nProvider, isLang, type Lang } from './i18n'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Dev } from './pages/Dev'
import { Meca } from './pages/Meca'
import { NotFound } from './pages/NotFound'

function preferredLang(): Lang {
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

function LangRoot() {
  const { lang } = useParams()
  return isLang(lang) ? (
    <I18nProvider lang={lang}>
      <Layout />
    </I18nProvider>
  ) : (
    <I18nProvider lang="fr">
      <Layout>
        <NotFound />
      </Layout>
    </I18nProvider>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Navigate to={`/${preferredLang()}`} replace />} />
        <Route path=":lang" element={<LangRoot />}>
          <Route index element={<Home />} />
          <Route path="dev" element={<Dev />} />
          <Route path="meca" element={<Meca />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
