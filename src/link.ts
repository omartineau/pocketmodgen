/**
 * Les deux formes de lien, toujours dans l'ancre de l'URL, que le navigateur n'envoie jamais au serveur :
 * - `#livret=…`, encodé, fait par « Copier le lien » ;
 * - `#pages=couverture,objectifs,…&p2.objectifs=Courir%7CLire`, lisible, qu'une IA ou une personne peut écrire.
 */
import { decodeBooklet, fallbackSlot, parseBooklet, SLOT_COUNT, slotsOf, type Booklet, type Slot } from './booklet'
import { findPage } from './catalog'
import { findGoal, GOALS } from './goals'
import { translate, type Lang } from './i18n'
import { INKS, type InkId } from './ink'
import { toList } from './page'
import { parseWeek, weekId, type Week } from './week'

export interface OpenedLink {
  booklet: Booklet
  /** Semaine demandée par le lien. */
  week: Week | null
  /** Une partie du lien n'a pas trouvé sa place : page ou champ inconnu, liste trop longue… */
  partial: boolean
}

const LIST_SEPARATOR = '|'

export function parseLink(hash: string): OpenedLink | null {
  const params = new URLSearchParams(hash.replace(/^#/, ''))
  const encoded = params.get('livret')
  if (encoded) {
    const booklet = decodeBooklet(encoded)
    return booklet && { booklet, week: null, partial: false }
  }
  if (!params.has('pages') && !params.has('goal')) return null
  return parseReadable(params)
}

function parseReadable(params: URLSearchParams): OpenedLink {
  let partial = false
  /** Garde une valeur reconnue ; sinon, le signale. */
  const known = <T>(name: string, find: (text: string) => T | null | undefined): T | null => {
    const text = params.get(name)?.trim()
    if (!text) return null
    const found = find(text) ?? null
    if (found === null) partial = true
    return found
  }

  const goal = known('goal', findGoal)
  const ids = (params.get('pages') ?? '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean)
  if (ids.length > SLOT_COUNT || ids.some((id) => !findPage(id))) partial = true
  const chosen: Slot[] = ids.length ? ids.slice(0, SLOT_COUNT).map((page) => ({ page, values: {} })) : slotsOf(goal ?? GOALS[0])
  const slots = Array.from({ length: SLOT_COUNT }, (_, i) => chosen[i] ?? fallbackSlot())

  for (const [name, value] of params) {
    const target = /^p(\d+)\.(.+)$/.exec(name)
    if (!target) continue
    const slot = slots[Number(target[1]) - 1]
    const field = slot && findPage(slot.page)?.fields?.find((f) => f.key === target[2])
    if (!field) {
      partial = true
    } else if (field.kind === 'list') {
      const items = toList(value.replaceAll(LIST_SEPARATOR, '\n'))
      if (items.length > field.max) partial = true
      slot.values[field.key] = items.join('\n')
    } else {
      if (field.kind === 'choice' && !field.options.some((o) => o.value === value)) partial = true
      slot.values[field.key] = value.trim()
    }
  }

  const ink = known('ink', findInk)
  const week = known('week', parseWeek)
  const booklet = parseBooklet({
    goal: goal?.id,
    ink,
    marks: !isOff(params.get('marks')),
    corners: params.has('corners') && !isOff(params.get('corners')),
    slots,
  })!
  return { booklet, week, partial }
}

const isOff = (value: string | null) => value !== null && ['0', 'false', 'no', 'non'].includes(value.trim().toLowerCase())

function findInk(name: string): InkId | undefined {
  const wanted = name.toLowerCase()
  return (Object.keys(INKS) as InkId[]).find((id) => id === wanted || INKS[id].label.en.toLowerCase() === wanted)
}

/** `encodeURIComponent` laisse passer des signes qui coupent un lien dans un message. */
const encode = (text: string) => encodeURIComponent(text).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)

/** L'ancre lisible d'un livret. Seuls les champs remplis y figurent. */
export function readableHash(booklet: Booklet, lang: Lang, week?: Week): string {
  const params = [`pages=${booklet.slots.map((s) => s.page).join(',')}`]
  booklet.slots.forEach((slot, i) => {
    for (const field of findPage(slot.page)?.fields ?? []) {
      const value = slot.values[field.key]
      if (value === undefined) continue
      const text = typeof value === 'string' ? value : translate(lang, value)
      params.push(`p${i + 1}.${field.key}=${encode(field.kind === 'list' ? toList(text).join(LIST_SEPARATOR) : text)}`)
    }
  })
  if (week) params.push(`week=${weekId(week)}`)
  if (booklet.ink !== 'noir') params.push(`ink=${booklet.ink}`)
  if (booklet.corners) params.push('corners=1')
  if (!booklet.marks) params.push('marks=0')
  return `#${params.join('&')}`
}
