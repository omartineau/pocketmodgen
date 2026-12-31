import { createContext } from 'preact'
import { useCallback, useContext, useEffect, useState } from 'preact/hooks'

export const LANGS = ['fr', 'en'] as const
export type Lang = (typeof LANGS)[number]

/** Un texte dans toutes les langues : en oublier une est une erreur de compilation. */
export type Localized = Record<Lang, string>
export type Translate = (text: Localized) => string

export const LANG_NAMES: Record<Lang, string> = { fr: 'Français', en: 'English' }

export const otherLang = (lang: Lang): Lang => (lang === 'fr' ? 'en' : 'fr')

export const isLang = (value: unknown): value is Lang => LANGS.includes(value as Lang)

/** Première langue connue dans l'ordre de préférence du navigateur, l'anglais sinon. */
export function detectLang(preferred: readonly string[]): Lang {
  for (const tag of preferred) {
    const base = tag.toLowerCase().split('-')[0]
    if (isLang(base)) return base
  }
  return 'en'
}

export const LangContext = createContext<Lang>('fr')
export const useLang = () => useContext(LangContext)

export function useT(): Translate {
  const lang = useLang()
  return useCallback((text: Localized) => text[lang], [lang])
}

const STORAGE_KEY = 'pocketmod-lang'

function chosenLang(): Lang | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return isLang(stored) ? stored : null
  } catch {
    return null
  }
}

const currentLang = () => chosenLang() ?? detectLang(navigator.languages)

/** Suit la langue du navigateur, sauf si l'utilisateur en a choisi une avec le bouton. */
export function useLangSetting(): [Lang, (lang: Lang) => void] {
  const [lang, setLang] = useState(currentLang)

  useEffect(() => {
    const update = () => setLang(currentLang())
    window.addEventListener('languagechange', update)
    return () => window.removeEventListener('languagechange', update)
  }, [])

  const choose = useCallback((next: Lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Stockage bloqué : le choix vaut pour cette visite.
    }
    setLang(next)
  }, [])

  return [lang, choose]
}
