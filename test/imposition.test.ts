import { expect, test } from 'vitest'
import { PLACEMENTS, type Placement } from '../src/imposition'

const at = (row: number) => PLACEMENTS.filter((p) => p.row === row).sort((a, b) => a.column - b.column)
const placement = (page: number) => PLACEMENTS.find((p) => p.page === page)!

test('le haut des pages part du pli central', () => {
  expect(at(0).map((p) => p.page)).toEqual([7, 6, 5, 4])
  expect(at(1).map((p) => p.page)).toEqual([8, 1, 2, 3])
  expect(at(0).every((p) => p.upsideDown)).toBe(true)
  expect(at(1).every((p) => !p.upsideDown)).toBe(true)
})

test('les pages encore attachées après la coupe se plient par le haut', () => {
  for (const column of [0, 3]) {
    const [above, below] = PLACEMENTS.filter((p) => p.column === column).sort((a, b) => a.row - b.row)
    expect(Math.abs(above.page - below.page)).toBe(1)
    expect([above.upsideDown, below.upsideDown]).toEqual([true, false])
  }
})

test('les deux pages d’une double page se touchent, dans le bon sens', () => {
  const visualColumn = (p: Placement) => (p.upsideDown ? -p.column : p.column)
  for (const [left, right] of [
    [8, 1],
    [2, 3],
    [4, 5],
    [6, 7],
  ].map((pair) => pair.map(placement))) {
    expect(left.row).toBe(right.row)
    expect(visualColumn(right) - visualColumn(left)).toBe(1)
  }
})

test('la coupe sépare les quatre pages du milieu, pas celles des bords', () => {
  const inner = PLACEMENTS.filter((p) => p.column === 1 || p.column === 2).map((p) => p.page)
  expect(inner.sort()).toEqual([1, 2, 5, 6])
})
