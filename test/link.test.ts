import { expect, test } from 'vitest'
import { defaultBooklet, encodeBooklet, slotsOf } from '../src/booklet'
import { GOALS } from '../src/goals'
import { parseLink, readableHash } from '../src/link'
import { weekId } from '../src/week'

const pagesOf = (hash: string) => parseLink(hash)!.booklet.slots.map((s) => s.page)

test('un lien écrit à la main donne le livret demandé', () => {
  const { booklet, week, partial } = parseLink(
    '#pages=couverture-titre,objectifs,jours,jours,jours,taches,notes-points,dos' +
      '&p1.titre=Été%20à%20Saint-Malo&p2.objectifs=Lire%7CCourir | Dormir&p3.jours=mer-jeu&p6.elements=Pain+%26+lait%0ASel&week=2027-01-04&ink=blue&corners=1&marks=0',
  )!
  expect(partial).toBe(false)
  expect(weekId(week!)).toBe('2027-W01')
  expect(booklet).toMatchObject({ goal: null, ink: 'bleu', corners: true, marks: false })
  expect(booklet.slots).toHaveLength(8)
  expect(booklet.slots[0]).toEqual({ page: 'couverture-titre', values: { titre: 'Été à Saint-Malo' } })
  expect(booklet.slots[1].values).toEqual({ objectifs: 'Lire\nCourir\nDormir' })
  expect(booklet.slots[2].values).toEqual({ jours: 'mer-jeu' })
  expect(booklet.slots[5].values).toEqual({ elements: 'Pain & lait\nSel' })
})

test('un objectif suffit, et ses pages se complètent sans modifier l’objectif', () => {
  const { booklet, week, partial } = parseLink('#goal=projet&p1.titre=Potager')!
  const projet = GOALS.find((g) => g.id === 'projet')!
  expect({ week, partial, goal: booklet.goal }).toEqual({ week: null, partial: false, goal: 'projet' })
  expect(booklet.slots.map((s) => s.page)).toEqual(slotsOf(projet).map((s) => s.page))
  expect(booklet.slots[0].values).toEqual({ titre: 'Potager' })
  expect(slotsOf(projet)[0].values.titre).toEqual({ fr: 'Mon projet', en: 'My project' })
})

test('complète avec des lignes et signale ce qui ne trouve pas sa place', () => {
  expect(pagesOf('#pages=couverture,taches')).toEqual(['couverture', 'taches', ...Array(6).fill('notes-lignes')])
  expect(parseLink('#pages=couverture,taches')!.partial).toBe(false)
  for (const hash of [
    '#pages=couverture,inconnue',
    `#pages=${Array(9).fill('taches').join(',')}`,
    '#goal=inconnu',
    '#pages=taches&p1.couleur=x',
    '#pages=taches&p9.titre=x',
    '#pages=taches&p0.titre=x',
    '#pages=jours&p1.jours=hier',
    '#pages=objectifs&p1.objectifs=1%7C2%7C3%7C4',
    '#pages=taches&week=2027-W60',
    '#pages=taches&ink=violet',
  ]) {
    const link = parseLink(hash)!
    expect(link.partial, hash).toBe(true)
    expect(link.booklet.slots, hash).toHaveLength(8)
  }
})

test('ignore les ancres qui ne sont pas des livrets', () => {
  for (const hash of ['', '#', '#pliage', '#livret=%%%', '#livret=bm9w']) expect(parseLink(hash), hash).toBeNull()
})

test('ouvre toujours les liens encodés de « Copier le lien »', () => {
  const booklet = { ...defaultBooklet(), corners: true }
  expect(parseLink(`#livret=${encodeBooklet(booklet)}`)).toEqual({ booklet, week: null, partial: false })
})

test('le lien lisible redonne les mêmes pages et les mêmes textes', () => {
  const booklet = { ...defaultBooklet(), goal: null, ink: 'vert' as const, corners: true, marks: false }
  const text = `L'été (50 %) & "co" #1 + 2 = ça*!`
  booklet.slots = booklet.slots.map((slot) => (slot.page === 'taches' ? { page: 'taches', values: { titre: text, elements: `${text}\nb` } } : slot))
  const hash = readableHash(booklet, 'fr')
  expect(hash).not.toMatch(/[\s'"()*<>|]/)
  expect(parseLink(hash)).toEqual({ booklet, week: null, partial: false })
})
