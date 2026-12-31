import { CATEGORIES, type PageType } from './page'

const modules = import.meta.glob<{ default: PageType }>('./pages/*.tsx', { eager: true })

const RANK = Object.keys(CATEGORIES)

/** Toutes les pages de `src/pages/`, enregistrées automatiquement. */
export const CATALOG: PageType[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => RANK.indexOf(a.category) - RANK.indexOf(b.category) || a.order - b.order)

const byId = new Map(CATALOG.map((p) => [p.id, p]))
export const findPage = (id: string) => byId.get(id)
