import type { ComponentType } from 'preact'
import type { Week } from './week'

export const CATEGORIES = ['Couvertures', 'Objectifs', 'Planning', 'Suivi', 'Notes', 'Quotidien', 'Bilan'] as const
export type Category = (typeof CATEGORIES)[number]

export type Field =
  | { key: string; label: string; kind: 'text'; default?: string; placeholder?: string }
  /** Une valeur par ligne. */
  | { key: string; label: string; kind: 'list'; default?: string; placeholder?: string; max: number }
  | { key: string; label: string; kind: 'choice'; default: string; options: { value: string; label: string }[] }

export type Values = Record<string, string>

export interface PageProps {
  week: Week
  /** Valeurs des champs, défauts compris. */
  values: Values
}

export interface PageType {
  /** Identifiant stable : il figure dans les liens partagés. */
  id: string
  name: string
  category: Category
  /** À quoi sert la page, en une phrase. */
  summary: string
  /** Position dans sa catégorie. */
  order: number
  fields?: Field[]
  Page: ComponentType<PageProps>
}

/** Aide au typage : `export default definePage({ … })` dans un fichier de `src/pages/`. */
export const definePage = (page: PageType) => page

export function resolveValues(page: PageType, values: Values): Values {
  return Object.fromEntries((page.fields ?? []).map((f) => [f.key, values[f.key] ?? f.default ?? '']))
}

/** Lignes non vides d'un champ `list`. */
export const toList = (value: string) =>
  value
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
