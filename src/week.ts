/** Semaines ISO : elles commencent le lundi, la semaine 1 contient le premier jeudi de l'année. */

import { LANGS, type Lang } from './i18n'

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
  const monday = new Date(noon.getTime() - ((noon.getUTCDay() + 6) % 7) * DAY)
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

// L'anglais britannique, car il va avec le format A4 et les semaines qui commencent le lundi.
const LOCALES: Record<Lang, string> = { fr: 'fr-FR', en: 'en-GB' }

const formatter = (options: Intl.DateTimeFormatOptions) => {
  const formats = Object.fromEntries(
    LANGS.map((lang) => [lang, new Intl.DateTimeFormat(LOCALES[lang], { ...options, timeZone: 'UTC' })]),
  ) as Record<Lang, Intl.DateTimeFormat>
  return (d: Date, lang: Lang) => formats[lang].format(d)
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const weekday = formatter({ weekday: 'long' })
const monthLong = formatter({ month: 'long' })
const monthShort = formatter({ month: 'short' })

export const dayName = (d: Date, lang: Lang) => capitalize(weekday(d, lang))
export const dayShort = (d: Date, lang: Lang) => dayName(d, lang).slice(0, 3)
export const dayInitial = (d: Date, lang: Lang) => dayName(d, lang).charAt(0)
export const dayNumber = (d: Date) => d.getUTCDate()
export const monthName = (d: Date, lang: Lang) => capitalize(monthLong(d, lang))

/** « S53 » en français, « W53 » en anglais. */
export const weekTag = (week: Week, lang: Lang, digits = 1) =>
  `${lang === 'fr' ? 'S' : 'W'}${String(week.number).padStart(digits, '0')}`

/** « 5 – 11 janvier 2026 », « 28 déc. 2026 – 3 janv. 2027 », « 28 Dec 2026 – 3 Jan 2027 » */
export function weekRange({ days }: Week, lang: Lang): string {
  const [a, b] = [days[0], days[6]]
  const day = (d: Date) => (lang === 'fr' && dayNumber(d) === 1 ? '1er' : String(dayNumber(d)))
  const yearA = a.getUTCFullYear()
  const yearB = b.getUTCFullYear()
  if (a.getUTCMonth() === b.getUTCMonth()) return `${day(a)} – ${day(b)} ${monthLong(b, lang)} ${yearB}`
  const start = `${day(a)} ${monthShort(a, lang)}${yearA === yearB ? '' : ` ${yearA}`}`
  return `${start} – ${day(b)} ${monthShort(b, lang)} ${yearB}`
}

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
