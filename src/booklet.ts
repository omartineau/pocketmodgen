import { findPage } from './catalog'
import { findGoal, GOALS, type Goal } from './goals'
import { LANGS, type Localized } from './i18n'
import { INKS, type InkId } from './ink'
import type { Values } from './page'

export interface Slot {
  page: string
  /** Seulement les valeurs modifiées ; les défauts viennent du catalogue. */
  values: Values
}

export interface Booklet {
  goal: string | null
  ink: InkId
  /** Repères de pli et trait de coupe sur la feuille imprimée. */
  marks: boolean
  /** Coins extérieurs à arrondir, avec un tracé de découpe en pointillés. */
  corners: boolean
  /** Huit emplacements ; l'indice 0 est la couverture. */
  slots: Slot[]
}

export const SLOT_COUNT = 8
/** Des lignes, à la place d'une page inconnue ou manquante. */
export const fallbackSlot = (): Slot => ({ page: 'notes-lignes', values: {} })
const MAX_TEXT = 2000

export const slotsOf = (goal: Goal): Slot[] =>
  goal.pages.map((p) => (typeof p === 'string' ? { page: p, values: {} } : { page: p[0], values: { ...p[1] } }))

export const defaultBooklet = (): Booklet => ({ goal: GOALS[0].id, ink: 'noir', marks: true, corners: false, slots: slotsOf(GOALS[0]) })

export function replaceSlot(booklet: Booklet, index: number, slot: Slot): Booklet {
  return { ...booklet, slots: booklet.slots.map((s, i) => (i === index ? slot : s)) }
}

export function swapSlots(booklet: Booklet, a: number, b: number): Booklet {
  const slots = [...booklet.slots]
  ;[slots[a], slots[b]] = [slots[b], slots[a]]
  return { ...booklet, slots }
}

const isLocalized = (v: unknown): v is Localized => isRecord(v) && LANGS.every((lang) => typeof v[lang] === 'string')
const clip = (s: string) => s.slice(0, MAX_TEXT)

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

/** Relit un livret venu du stockage ou d'un lien. Renvoie `null` s'il est inutilisable. */
export function parseBooklet(data: unknown): Booklet | null {
  if (!isRecord(data) || !Array.isArray(data.slots) || data.slots.length !== SLOT_COUNT) return null
  const slots: Slot[] = []
  for (const raw of data.slots) {
    if (!isRecord(raw) || typeof raw.page !== 'string') return null
    const page = findPage(raw.page)
    // Page retirée du catalogue ou inconnue : on garde l'emplacement avec des lignes.
    if (!page) {
      slots.push(fallbackSlot())
      continue
    }
    const given = isRecord(raw.values) ? raw.values : {}
    const values: Values = {}
    for (const field of page.fields ?? []) {
      const { key } = field
      if (!Object.hasOwn(given, key)) continue
      const value = given[key]
      if (field.kind === 'choice') {
        if (field.options.some((o) => o.value === value)) values[key] = value as string
      } else if (typeof value === 'string') values[key] = clip(value)
      else if (isLocalized(value)) values[key] = { fr: clip(value.fr), en: clip(value.en) }
    }
    slots.push({ page: page.id, values })
  }
  return {
    goal: typeof data.goal === 'string' && findGoal(data.goal) ? data.goal : null,
    ink: typeof data.ink === 'string' && Object.hasOwn(INKS, data.ink) ? (data.ink as InkId) : 'noir',
    marks: data.marks !== false,
    corners: data.corners === true,
    slots,
  }
}

/** Le livret tient dans l'ancre de l'URL, que le navigateur n'envoie jamais au serveur. */
export function encodeBooklet(booklet: Booklet): string {
  const bytes = new TextEncoder().encode(JSON.stringify(booklet))
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeBooklet(encoded: string): Booklet | null {
  try {
    const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'))
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    return parseBooklet(JSON.parse(new TextDecoder().decode(bytes)))
  } catch {
    return null
  }
}
