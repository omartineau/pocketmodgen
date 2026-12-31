/** Semaines ISO : elles commencent le lundi, la semaine 1 contient le premier jeudi de l'année. */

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

/** À partir du vendredi, on prépare plutôt la semaine suivante. */
export function defaultWeek(today: Date): Week {
  const week = weekOf(today)
  return (today.getDay() + 6) % 7 >= 4 ? shiftWeek(week, 1) : week
}

const formatter = (options: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat('fr-FR', { ...options, timeZone: 'UTC' })
  return (d: Date) => f.format(d)
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const weekday = formatter({ weekday: 'long' })
const monthLong = formatter({ month: 'long' })
const monthShort = formatter({ month: 'short' })

export const dayName = (d: Date) => capitalize(weekday(d))
export const dayInitial = (d: Date) => dayName(d).charAt(0)
export const dayNumber = (d: Date) => d.getUTCDate()
export const monthName = (d: Date) => capitalize(monthLong(d))

const ordinal = (d: Date) => (dayNumber(d) === 1 ? '1er' : String(dayNumber(d)))
export const dayAndMonth = (d: Date) => `${ordinal(d)} ${monthLong(d)}`

/** « 5 – 11 janvier 2026 », « 28 déc. 2026 – 3 janv. 2027 » */
export function weekRange({ days }: Week): string {
  const [a, b] = [days[0], days[6]]
  const yearA = a.getUTCFullYear()
  const yearB = b.getUTCFullYear()
  if (yearA !== yearB) return `${ordinal(a)} ${monthShort(a)} ${yearA} – ${ordinal(b)} ${monthShort(b)} ${yearB}`
  if (a.getUTCMonth() !== b.getUTCMonth()) return `${ordinal(a)} ${monthShort(a)} – ${ordinal(b)} ${monthShort(b)} ${yearB}`
  return `${ordinal(a)} – ${ordinal(b)} ${monthLong(b)} ${yearB}`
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
