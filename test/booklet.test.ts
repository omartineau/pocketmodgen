import { expect, test } from 'vitest'
import { decodeBooklet, defaultBooklet, encodeBooklet, parseBooklet, SLOT_COUNT, slotsOf, swapSlots } from '../src/booklet'
import { CATALOG, findPage } from '../src/catalog'
import { GOALS } from '../src/goals'
import { resolveValues } from '../src/page'

test('chaque page du catalogue a un identifiant unique', () => {
  expect(CATALOG.length).toBeGreaterThan(20)
  expect(new Set(CATALOG.map((p) => p.id)).size).toBe(CATALOG.length)
})

test('chaque objectif remplit huit pages avec des pages et des champs connus', () => {
  for (const goal of GOALS) {
    const slots = slotsOf(goal)
    expect(slots, goal.id).toHaveLength(SLOT_COUNT)
    for (const id of goal.suggestions) expect(findPage(id), `${goal.id} : ${id}`).toBeDefined()
    for (const slot of slots) {
      const page = findPage(slot.page)
      expect(page, `${goal.id} : ${slot.page}`).toBeDefined()
      const keys = (page!.fields ?? []).map((f) => f.key)
      for (const key of Object.keys(slot.values)) expect(keys).toContain(key)
    }
  }
})

test('un lien partagé redonne le même livret, accents compris', () => {
  const booklet = defaultBooklet()
  booklet.ink = 'vert'
  booklet.slots[1].values = { titre: 'Été à Saint-Malo 🌊', objectifs: 'Écrire\nDessiner' }
  expect(decodeBooklet(encodeBooklet(booklet))).toEqual(booklet)
})

test('les textes d’un objectif suivent la langue, ceux de l’utilisateur restent tels quels', () => {
  const booklet = { ...defaultBooklet(), slots: slotsOf(GOALS.find((g) => g.id === 'projet')!) }
  const [cover] = decodeBooklet(encodeBooklet(booklet))!.slots
  const page = findPage(cover.page)!
  expect(resolveValues(page, cover.values, (text) => text.en).titre).toBe('My project')
  expect(resolveValues(page, cover.values, (text) => text.fr).titre).toBe('Mon projet')
  expect(resolveValues(page, { titre: 'Potager' }, (text) => text.en).titre).toBe('Potager')
})

test('un lien abîmé ou inattendu ne casse rien', () => {
  expect(decodeBooklet('%%%')).toBeNull()
  expect(decodeBooklet('bm9w')).toBeNull()
  expect(parseBooklet({ slots: [] })).toBeNull()
  expect(parseBooklet({ slots: Array(8).fill(null) })).toBeNull()

  const parsed = parseBooklet({
    goal: 'inconnu',
    ink: '__proto__',
    slots: Array(8).fill({ page: 'taches', values: { titre: { fr: 'Incomplet' }, elements: 'a', pirate: 'x' } }),
  })!
  expect(parsed).toMatchObject({ goal: null, ink: 'noir', marks: true, corners: false })
  expect(parsed.slots[0].values).toEqual({ elements: 'a' })
  expect(parseBooklet({ slots: Array(8).fill({ page: 'jours', values: { jours: 'hier' } }) })!.slots[0].values).toEqual({})
  expect(parseBooklet({ slots: Array(8).fill({ page: 'supprimee' }) })!.slots[0].page).toBe('notes-lignes')
})

test('échange deux pages sans toucher à l’original', () => {
  const booklet = defaultBooklet()
  const swapped = swapSlots(booklet, 1, 6)
  expect(swapped.slots[1]).toBe(booklet.slots[6])
  expect(swapped.slots[6]).toBe(booklet.slots[1])
  expect(booklet.slots[1].page).toBe('objectifs')
})
