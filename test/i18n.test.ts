import { beforeAll, expect, test } from 'vitest'
import { CATALOG } from '../src/catalog'
import { detectLang, isSource, LANGS, loadTexts, translate, type Lang } from '../src/i18n'
import { parseWeek, weekRange, weekTag, dayName, monthName } from '../src/week'

const files = import.meta.glob<{ default: Record<string, string> }>('../src/locales/*.json', { eager: true })
const dictionaries = Object.entries(files).map(([path, file]) => [path.match(/([\w-]+)\.json$/)![1], file.default] as const)

beforeAll(() => Promise.all(LANGS.map(loadTexts)))

test('choisit la première langue connue du navigateur, l’anglais sinon', () => {
  const cases: [string[], Lang][] = [
    [['fr-FR', 'en-US'], 'fr'],
    [['en-GB', 'fr'], 'en'],
    [['de-AT', 'en'], 'de'],
    [['FR'], 'fr'],
    [['pt-BR', 'en'], 'pt-BR'],
    [['pt-PT'], 'pt'],
    [['pt'], 'pt'],
    [['nn-NO'], 'nb'],
    [['ja', 'el-GR', 'en'], 'el'],
    [['ja', 'ko'], 'en'],
    [[], 'en'],
  ]
  for (const [preferred, lang] of cases) expect(detectLang(preferred), preferred.join()).toBe(lang)
})

test('chaque langue du menu a ses textes', () => {
  expect(dictionaries.map(([lang]) => lang).sort()).toEqual(LANGS.filter((lang) => !isSource(lang)).sort())
})

test('les traductions gardent les variables et les retours à la ligne', () => {
  const marks = (text: string) => [...text.matchAll(/\{\w+\}|\n/g)].map(String).sort()
  for (const [lang, texts] of dictionaries) {
    for (const [english, translated] of Object.entries(texts)) {
      expect(translated.trim(), `${lang} : ${english}`).not.toBe('')
      expect(marks(translated), `${lang} : ${english}`).toEqual(marks(english))
    }
  }
})

test('traduit, remplit les variables, et garde l’anglais quand un texte manque', () => {
  const week = { fr: 'Semaine {n}', en: 'Week {n}' }
  expect(translate('fr', week, { n: 3 })).toBe('Semaine 3')
  expect(translate('de', week, { n: 3 })).toBe('Woche 3')
  expect(translate('de', { fr: 'Texte nouveau', en: 'A brand new text' })).toBe('A brand new text')
})

test('écrit les dates dans chaque langue, sans dépendre du navigateur', () => {
  const week = parseWeek('2027-W06')!
  const across = parseWeek('2026-W53')!
  expect(weekRange(week, 'de')).toBe('8.–14. Februar 2027')
  expect(weekRange(week, 'pl')).toBe('8 – 14 lutego 2027')
  expect(weekRange(week, 'hu')).toBe('2027. február 8–14.')
  expect(weekRange(week, 'pt-BR')).toBe('8 – 14 de fevereiro de 2027')
  expect(weekRange(across, 'lt')).toBe('2026-12-28 – 2027-01-03')
  expect(weekRange(across, 'cs')).toBe('28. 12. 2026 – 3. 1. 2027')
  expect(weekRange(parseWeek('2027-W17')!, 'da')).toBe('26. apr. – 2. maj 2027')
  expect(dayName(week.days[2], 'ga')).toBe('Dé Céadaoin')
  expect(monthName(week.days[0], 'el')).toBe('Φεβρουάριος')
  expect(weekTag(week, 'hu')).toBe('6. hét')
  for (const lang of LANGS) {
    for (let month = 1; month <= 12; month++) expect(monthName(new Date(Date.UTC(2027, month - 1, 15)), lang), lang).toMatch(/^\p{Lu}\p{L}+/u)
    for (const period of [week, across]) expect(weekRange(period, lang), lang).not.toMatch(/undefined|[{}]/)
  }
})

test('les pages et les titres du catalogue sont traduits partout', () => {
  for (const lang of LANGS.filter((l) => !isSource(l))) {
    const same = CATALOG.filter((page) => translate(lang, page.summary) === page.summary.en)
    expect(same.map((page) => page.id), lang).toEqual([])
  }
})
