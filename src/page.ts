import type { ComponentType } from 'preact'
import type { Lang, Localized, Translate } from './i18n'
import type { Week } from './week'

/** Dans l'ordre d'affichage du catalogue. */
export const CATEGORIES = {
  covers: { fr: 'Couvertures', en: 'Covers' },
  goals: { fr: 'Objectifs', en: 'Goals' },
  planning: { fr: 'Planning', en: 'Planning' },
  tracking: { fr: 'Suivi', en: 'Tracking' },
  notes: { fr: 'Notes', en: 'Notes' },
  daily: { fr: 'Quotidien', en: 'Everyday' },
  review: { fr: 'Bilan', en: 'Review' },
} satisfies Record<string, Localized>
export type Category = keyof typeof CATEGORIES

export type Field =
  /** `chars` : longueur qui tient sans être coupée, indiquée aux IA. Pour une liste, celle d'une ligne. */
  | { key: string; label: Localized; kind: 'text'; default?: Localized; placeholder?: Localized; chars?: number }
  /** Une valeur par ligne. */
  | { key: string; label: Localized; kind: 'list'; default?: Localized; placeholder?: Localized; chars?: number; max: number }
  /** `default` et `value` sont des identifiants, enregistrés tels quels. */
  | { key: string; label: Localized; kind: 'choice'; default: string; options: { value: string; label: Localized }[] }

/** Une chaîne vient de l'utilisateur ; un texte traduit vient d'un objectif et suit la langue. */
export type Values = Record<string, string | Localized>

export interface PageProps {
  week: Week
  /** Valeurs des champs dans la langue courante, défauts compris. */
  values: Record<string, string>
  lang: Lang
  /** Choisit la bonne langue : `t({ fr: 'Bilan', en: 'Review' })`. */
  t: Translate
}

export interface PageType {
  /** Identifiant stable : il figure dans les liens partagés. */
  id: string
  name: Localized
  category: Category
  /** À quoi sert la page, en une phrase. */
  summary: Localized
  /** Position dans sa catégorie. */
  order: number
  fields?: Field[]
  Page: ComponentType<PageProps>
}

/** Aide au typage : `export default definePage({ … })` dans un fichier de `src/pages/`. */
export const definePage = (page: PageType) => page

export function resolveValues(page: PageType, values: Values, t: Translate): Record<string, string> {
  const text = (value: string | Localized) => (typeof value === 'string' ? value : t(value))
  return Object.fromEntries((page.fields ?? []).map((f) => [f.key, text(values[f.key] ?? f.default ?? '')]))
}

/** Lignes non vides d'un champ `list`. */
export const toList = (value: string) =>
  value
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
