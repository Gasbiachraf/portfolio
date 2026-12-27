import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { fr, type Dict } from './fr'
import { en } from './en'

export const LANGS = ['fr', 'en'] as const
export type Lang = (typeof LANGS)[number]
export type Localized = Record<Lang, string>

export const DICTS: Record<Lang, Dict> = { fr, en }

export function isLang(value: string | undefined): value is Lang {
  return LANGS.includes(value as Lang)
}

/** Falls back to French if a translation is empty: never a blank or a raw key. */
export const pick = (value: Localized, lang: Lang) => value[lang] || value.fr

const I18nContext = createContext<Lang>('fr')

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return <I18nContext.Provider value={lang}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const lang = useContext(I18nContext)
  return {
    lang,
    t: DICTS[lang],
    l: (value: Localized) => pick(value, lang),
    path: (to = '') => `/${lang}${to}`,
  }
}

/** Sets the document title for the current page. */
export function useTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
