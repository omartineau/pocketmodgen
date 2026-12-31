/** Semaines ISO : elles commencent le lundi, la semaine 1 contient le premier jeudi de l'année. */

import { dateRange, dayNames, monthTitle, weekLabel } from './dates'
import type { Lang } from './i18n'

const DAY = 86_400_000

export interface Week {
  /** Numéro ISO, de 1 à 53. */
  number: number
  /** Année ISO, qui peut différer de l'année civile autour du 1er janvier. */
  year: number
  /** Les sept jours, du lundi au dimanche, à midi UTC (pas de décalage d'heure d'été). */
  days: Date[]
}

const atNoon = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d, 12))

/** Semaine qui contient la date locale donnée. */
export function weekOf(date: Date): Week {
  return weekOfNoon(atNoon(date.getFullYear(), date.getMonth(), date.getDate()))
}

function weekOfNoon(noon: Date): Week {
  const monday = new Date(noon.getTime() - (weekdayIndex(noon)) * DAY)
  const thursday = new Date(monday.getTime() + 3 * DAY)
  const year = thursday.getUTCFullYear()
  const number = Math.floor((thursday.getTime() - atNoon(year, 0, 1).getTime()) / DAY / 7) + 1
  return { number, year, days: Array.from({ length: 7 }, (_, i) => new Date(monday.getTime() + i * DAY)) }
}

export function shiftWeek(week: Week, by: number): Week {
  return weekOfNoon(new Date(week.days[0].getTime() + by * 7 * DAY))
}

/** Semaine écrite « 2027-W01 », ou donnée par l'un de ses jours, « 2027-01-04 ». */
export function parseWeek(text: string): Week | null {
  const iso = /^(\d{4})-?[WS](\d{1,2})$/i.exec(text.trim())
  if (iso) {
    const [year, number] = [Number(iso[1]), Number(iso[2])]
    // Le 4 janvier est toujours dans la semaine 1.
    const week = shiftWeek(weekOfNoon(atNoon(year, 0, 4)), number - 1)
    return week.year === year && week.number === number ? week : null
  }
  const day = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text.trim())
  if (!day) return null
  const [year, month, date] = day.slice(1).map(Number)
  const noon = atNoon(year, month - 1, date)
  return noon.getUTCMonth() === month - 1 && noon.getUTCDate() === date ? weekOfNoon(noon) : null
}

/** « 2027-W01 », la forme relue par `parseWeek`. */
export const weekId = (week: Week) => `${week.year}-W${String(week.number).padStart(2, '0')}`

/** À partir du vendredi, on prépare plutôt la semaine suivante. */
export function defaultWeek(today: Date): Week {
  const week = weekOf(today)
  return (today.getDay() + 6) % 7 >= 4 ? shiftWeek(week, 1) : week
}

const weekdayIndex = (d: Date) => (d.getUTCDay() + 6) % 7

export const dayName = (d: Date, lang: Lang) => dayNames(lang, weekdayIndex(d)).full
export const dayShort = (d: Date, lang: Lang) => dayNames(lang, weekdayIndex(d)).short
export const dayInitial = (d: Date, lang: Lang) => dayNames(lang, weekdayIndex(d)).initial
export const dayNumber = (d: Date) => d.getUTCDate()
export const monthName = (d: Date, lang: Lang) => monthTitle(lang, d.getUTCMonth())

/** « S53 » en français, « W53 » en anglais, « KW53 » en allemand. */
export const weekTag = (week: Week, lang: Lang) => weekLabel(lang, week.number)

/** « 5 – 11 janvier 2026 », « 28 déc. 2026 – 3 janv. 2027 », « 28 Dec 2026 – 3 Jan 2027 » */
export const weekRange = ({ days }: Week, lang: Lang) => dateRange(lang, days[0], days[6])

/** Grille d'un mois, du lundi au dimanche ; `null` pour les cases hors du mois. */
export function monthGrid(year: number, month: number): (Date | null)[][] {
  const first = atNoon(year, month, 1)
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const offset = (first.getUTCDay() + 6) % 7
  const cells = Array.from({ length: Math.ceil((offset + count) / 7) * 7 }, (_, i) => {
    const day = i - offset + 1
    return day >= 1 && day <= count ? atNoon(first.getUTCFullYear(), first.getUTCMonth(), day) : null
  })
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7))
}
