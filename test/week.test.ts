import { expect, test } from 'vitest'
import { dayNumber, defaultWeek, monthGrid, shiftWeek, weekOf, weekRange } from '../src/week'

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
  expect(weekRange(weekOf(new Date(2026, 0, 7)))).toBe('5 – 11 janvier 2026')
  expect(weekRange(weekOf(new Date(2026, 5, 3)))).toBe('1er – 7 juin 2026')
  expect(weekRange(weekOf(new Date(2026, 2, 31)))).toBe('30 mars – 5 avr. 2026')
  expect(weekRange(weekOf(new Date(2026, 11, 31)))).toBe('28 déc. 2026 – 3 janv. 2027')
})

test('construit la grille des mois, même au changement d’année', () => {
  const january = monthGrid(2026, 12)
  expect(january[0].map((d) => d && dayNumber(d))).toEqual([null, null, null, null, 1, 2, 3])
  expect(january.flat().filter(Boolean)).toHaveLength(31)
  expect(january.flat().find(Boolean)!.getUTCFullYear()).toBe(2027)
  expect(monthGrid(2027, 1)).toHaveLength(4)
})
