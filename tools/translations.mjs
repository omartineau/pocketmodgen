/**
 * Compare les textes du code avec `src/locales/` et liste ce qui manque ou ne sert plus.
 *   node tools/translations.mjs          bilan par langue
 *   node tools/translations.mjs de       détail pour une langue
 *   node tools/translations.mjs --list   tous les textes à traduire, en JSON
 */
import { globSync, readdirSync, readFileSync } from 'node:fs'

const root = new URL('..', import.meta.url).pathname
/** Écrits en français et en anglais seulement : les textes pour les IA, et la fiche de la couverture. */
const TWO_LANGUAGES = ['src/guide.ts', 'src/prompt.ts', 'src/CoverSheet.tsx']
const STRING = String.raw`'((?:[^'\\]|\\.)*)'`
const PAIR = new RegExp(String.raw`\{\s*fr:\s*${STRING},\s*en:\s*${STRING},?\s*\}`, 'g')
const unescape = (text) => text.replace(/\\n/g, '\n').replace(/\\(.)/g, '$1')

export function sourceTexts() {
  const texts = new Map()
  for (const file of globSync('src/**/*.{ts,tsx}', { cwd: root }).sort()) {
    if (TWO_LANGUAGES.includes(file)) continue
    for (const [, fr, en] of readFileSync(root + file, 'utf8').matchAll(PAIR)) {
      const key = unescape(en)
      if (!key) continue
      if (!texts.has(key)) texts.set(key, { en: key, fr: unescape(fr), files: [] })
      const { files } = texts.get(key)
      if (!files.includes(file)) files.push(file)
    }
  }
  return texts
}

export function compare(lang) {
  const texts = sourceTexts()
  const translated = JSON.parse(readFileSync(`${root}src/locales/${lang}.json`, 'utf8'))
  return {
    missing: [...texts.keys()].filter((key) => !translated[key]),
    unused: Object.keys(translated).filter((key) => !texts.has(key)),
  }
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const wanted = process.argv[2]
  if (wanted === '--list') console.log(JSON.stringify([...sourceTexts().values()], null, 2))
  else if (wanted) console.log(compare(wanted))
  else {
    for (const file of readdirSync(`${root}src/locales`)) {
      const { missing, unused } = compare(file.replace('.json', ''))
      console.log(`${file.padEnd(12)} manquants : ${missing.length}   inutiles : ${unused.length}`)
    }
  }
}
