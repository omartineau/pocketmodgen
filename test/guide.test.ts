import { expect, test } from 'vitest'
import { defaultBooklet, slotsOf } from '../src/booklet'
import { CATALOG } from '../src/catalog'
import { GOALS } from '../src/goals'
import { catalogData, exampleBooklet, fillPrompt, llmsTxt } from '../src/guide'
import { LANGS } from '../src/i18n'
import { parseLink } from '../src/link'
import { SITE_URL } from '../src/site'
import { parseWeek, weekId } from '../src/week'

const week = parseWeek('2027-W06')!
const site = 'http://exemple.test/livret/'
const prompt = (wish: string, lang: (typeof LANGS)[number]) => fillPrompt({ wish, site, booklet: defaultBooklet(), week }, lang)
/** Les liens complets d'un texte, sans le modèle de lien. */
const links = (text: string) => (text.match(/https?:\S+#\S+/g) ?? []).filter((url) => !url.includes('ID1'))

test('le guide et le prompt présentent toutes les pages, tous les champs et tous les objectifs', () => {
  for (const text of [llmsTxt(), prompt('', 'fr'), prompt('', 'en')]) {
    const [, goals, pages] = text.split(/^## (?:Objectifs tout prêts|Ready-made goals|Catalogue des pages|Page catalog)$/m)
    for (const page of CATALOG) {
      const line = pages.split('\n').find((l) => l.startsWith(`- ${page.id} — `))
      expect(line, page.id).toBeDefined()
      for (const field of page.fields ?? []) expect(line, page.id).toContain(`${field.key} (`)
    }
    for (const goal of GOALS) {
      const line = goals.split('\n').find((l) => l.startsWith(`- ${goal.id} — `))!
      const { booklet, partial } = parseLink(line.slice(line.indexOf('#')))!
      expect({ partial, pages: booklet.slots.map((s) => s.page) }).toEqual({ partial: false, pages: slotsOf(goal).map((s) => s.page) })
    }
    expect(text).not.toMatch(/undefined|null|\[object/)
  }
})

test('les liens donnés en exemple s’ouvrent sans rien perdre', () => {
  for (const lang of LANGS) {
    const [current, example, ...others] = links(prompt('Du calme', lang))
    expect(others).toEqual([])
    expect(current.startsWith(`${site}#`) && example.startsWith(`${site}#`)).toBe(true)
    expect(parseLink(new URL(current).hash)).toMatchObject({ partial: false, booklet: { slots: defaultBooklet().slots } })
    expect(weekId(parseLink(new URL(current).hash)!.week!)).toBe('2027-W06')
    expect(parseLink(new URL(example).hash)).toMatchObject({ partial: false, booklet: { slots: exampleBooklet(lang === 'fr' ? 'fr' : 'en').slots } })
  }
  expect(links(llmsTxt()).every((url) => url.startsWith(SITE_URL))).toBe(true)
})

test('le prompt contient la demande et la semaine, ou pose la question', () => {
  expect(prompt('  Rendre le dossier mardi ', 'fr')).toContain('\nRendre le dossier mardi\n')
  expect(prompt('x', 'fr')).toContain('8 – 14 février 2027 (week=2027-W06)')
  expect(prompt('', 'fr')).toContain('Demande-moi d’abord')
  expect(prompt(' ', 'en')).toContain('Ask me first')
})

test('le catalogue en données est complet et sérialisable', () => {
  const data = JSON.parse(JSON.stringify(catalogData()))
  expect(data.pages.map((p: { id: string }) => p.id)).toEqual(CATALOG.map((p) => p.id))
  expect(data.goals).toHaveLength(GOALS.length)
  expect(data.goals.every((g: { pages: unknown[] }) => g.pages.length === 8)).toBe(true)
})
