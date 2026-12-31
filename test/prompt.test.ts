import { expect, test } from 'vitest'
import { LANGS } from '../src/i18n'
import { buildPrompt } from '../src/prompt'
import { REPO, REPO_SLUG } from '../src/site'

test('le prompt contient le souhait, le projet et les étapes jusqu’à la publication', () => {
  for (const lang of LANGS) {
    const prompt = buildPrompt('  Une page pour mes plantes  ', lang)
    expect(prompt).toContain('\nUne page pour mes plantes\n')
    for (const part of [REPO, `gh repo fork ${REPO_SLUG} --clone`, 'src/site.ts', 'npm test', 'build_type=workflow']) {
      expect(prompt).toContain(part)
    }
  }
})

test('sans souhait, le prompt demande à l’IA de poser la question', () => {
  expect(buildPrompt(' ', 'fr')).toContain('Demande-moi d’abord')
  expect(buildPrompt('', 'en')).toContain('Ask me first')
})
