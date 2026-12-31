import { createContext } from 'preact'
import { useCallback, useContext } from 'preact/hooks'

/** Nom de chaque langue dans cette langue, dans l'ordre du menu. */
export const LANG_NAMES = {
  cs: 'Čeština',
  da: 'Dansk',
  de: 'Deutsch',
  et: 'Eesti',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  ga: 'Gaeilge',
  hr: 'Hrvatski',
  is: 'Íslenska',
  it: 'Italiano',
  lv: 'Latviešu',
  lt: 'Lietuvių',
  hu: 'Magyar',
  mt: 'Malti',
  nl: 'Nederlands',
  nb: 'Norsk',
  pl: 'Polski',
  pt: 'Português',
  'pt-BR': 'Português (Brasil)',
  ro: 'Română',
  sk: 'Slovenčina',
  sl: 'Slovenščina',
  fi: 'Suomi',
  sv: 'Svenska',
  el: 'Ελληνικά',
  bg: 'Български',
  uk: 'Українська',
} as const

export type Lang = keyof typeof LANG_NAMES
export const LANGS = Object.keys(LANG_NAMES) as Lang[]

/** Les langues écrites dans le code. Les autres sont dans `src/locales/`, rangées par texte anglais. */
const SOURCES = ['fr', 'en'] as const
export type Source = (typeof SOURCES)[number]
export const isSource = (lang: Lang): lang is Source => (SOURCES as readonly Lang[]).includes(lang)

/** Un texte du site : oublier le français ou l'anglais est une erreur de compilation. */
export type Localized = Record<Source, string>
type Variables = Record<string, string | number>
/** `t({ fr: 'Semaine {n}', en: 'Week {n}' }, { n: 3 })` */
export type Translate = (text: Localized, variables?: Variables) => string

type Dictionary = Record<string, string>
const files = import.meta.glob<{ default: Dictionary }>('./locales/*.json')
const dictionaries: Partial<Record<Lang, Dictionary>> = {}

/** Charge les textes d'une langue. À attendre avant de l'afficher. */
export async function loadTexts(lang: Lang): Promise<void> {
  if (isSource(lang) || dictionaries[lang]) return
  dictionaries[lang] = (await files[`./locales/${lang}.json`]()).default
}

/** Un texte sans traduction reste en anglais. */
export function translate(lang: Lang, text: Localized, variables?: Variables): string {
  const found = isSource(lang) ? text[lang] : (dictionaries[lang]?.[text.en] ?? text.en)
  return variables ? found.replace(/\{(\w+)\}/g, (match, key: string) => String(variables[key] ?? match)) : found
}

/** Autres étiquettes que les navigateurs emploient pour une de nos langues. */
const ALIASES: Record<string, Lang> = { no: 'nb', nn: 'nb' }

/** Première langue connue dans l'ordre de préférence du navigateur, l'anglais sinon. */
export function detectLang(preferred: readonly string[]): Lang {
  for (const tag of preferred) {
    const wanted = tag.toLowerCase()
    const base = wanted.split('-')[0]
    const found = LANGS.find((l) => l.toLowerCase() === wanted) ?? LANGS.find((l) => l === base) ?? ALIASES[base]
    if (found) return found
  }
  return 'en'
}

export const LangContext = createContext<Lang>('fr')
export const useLang = () => useContext(LangContext)

export function useT(): Translate {
  const lang = useLang()
  return useCallback((text: Localized, variables?: Variables) => translate(lang, text, variables), [lang])
}

const STORAGE_KEY = 'pocketmod-lang'

/** La langue choisie dans le menu, sinon celle du navigateur. */
export function preferredLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (LANGS.includes(stored as Lang)) return stored as Lang
  } catch {
    // Stockage bloqué : on suit le navigateur.
  }
  return detectLang(navigator.languages)
}

export function rememberLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Stockage bloqué : le choix vaut pour cette visite.
  }
}
