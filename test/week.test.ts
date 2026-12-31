import { expect, test } from 'vitest'
import { dayNumber, dayShort, defaultWeek, monthGrid, parseWeek, shiftWeek, weekId, weekOf, weekRange, weekTag } from '../src/week'

test('numérote les semaines selon la norme ISO', () => {
  const cases: [Date, number, number][] = [
    [new Date(2026, 0, 1), 1, 2026],
    [new Date(2026, 11, 31), 53, 2026],
    [new Date(2027, 0, 3), 53, 2026],
    [new Date(2027, 0, 4), 1, 2027],
    [new Date(2024, 11, 30), 1, 2025],
    [new Date(2023, 0, 1), 52, 2022],
  ]
  for (const [date, number, year] of cases) {
    expect(weekOf(date)).toMatchObject({ number, year })
  }
})

test('commence le lundi et passe les changements d’heure', () => {
  const week = weekOf(new Date(2026, 2, 29, 23, 30))
  expect(week.days.map(dayNumber)).toEqual([23, 24, 25, 26, 27, 28, 29])
  expect(shiftWeek(week, 1).days.map(dayNumber)).toEqual([30, 31, 1, 2, 3, 4, 5])
})

test('propose la semaine suivante à partir du vendredi', () => {
  expect(defaultWeek(new Date(2026, 11, 31)).number).toBe(53)
  expect(defaultWeek(new Date(2027, 0, 1)).number).toBe(1)
  expect(defaultWeek(new Date(2027, 0, 3)).number).toBe(1)
  expect(defaultWeek(new Date(2027, 0, 4)).number).toBe(1)
})

test('écrit les dates selon les mois et années couverts', () => {
  expect(weekRange(weekOf(new Date(2026, 0, 7)), 'fr')).toBe('5 – 11 janvier 2026')
  expect(weekRange(weekOf(new Date(2026, 5, 3)), 'fr')).toBe('1er – 7 juin 2026')
  expect(weekRange(weekOf(new Date(2026, 2, 31)), 'fr')).toBe('30 mars – 5 avr. 2026')
  expect(weekRange(weekOf(new Date(2026, 11, 31)), 'fr')).toBe('28 déc. 2026 – 3 janv. 2027')
})

test('écrit les dates et les jours en anglais', () => {
  const week = weekOf(new Date(2026, 11, 31))
  expect(weekRange(week, 'en')).toBe('28 Dec 2026 – 3 Jan 2027')
  expect(weekRange(weekOf(new Date(2026, 5, 3)), 'en')).toBe('1 – 7 June 2026')
  expect(week.days.map((d) => dayShort(d, 'en'))).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])
  expect(weekTag(week, 'en')).toBe('W53')
  expect(weekTag(shiftWeek(week, 1), 'fr', 2)).toBe('S01')
})

test('construit la grille des mois, même au changement d’année', () => {
  const january = monthGrid(2026, 12)
  expect(january[0].map((d) => d && dayNumber(d))).toEqual([null, null, null, null, 1, 2, 3])
  expect(january.flat().filter(Boolean)).toHaveLength(31)
  expect(january.flat().find(Boolean)!.getUTCFullYear()).toBe(2027)
  expect(monthGrid(2027, 1)).toHaveLength(4)
})

test('relit une semaine écrite par son numéro ou par l’un de ses jours', () => {
  expect(parseWeek('2027-W01')!.days[0].toISOString().slice(0, 10)).toBe('2027-01-04')
  expect(parseWeek('2027-s1')).toEqual(parseWeek('2027-01-10'))
  expect(parseWeek('2026-W53')).toEqual(weekOf(new Date(2027, 0, 1)))
  expect(weekId(parseWeek('2027-01-03')!)).toBe('2026-W53')
  for (const wrong of ['', '2027', '2027-W53', '2027-W00', '2027-02-30', '2027-13-01', 'demain']) expect(parseWeek(wrong), wrong).toBeNull()
})
