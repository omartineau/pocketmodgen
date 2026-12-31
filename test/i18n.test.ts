import { expect, test } from 'vitest'
import { detectLang } from '../src/i18n'

test('choisit la première langue connue du navigateur, l’anglais sinon', () => {
  expect(detectLang(['fr-FR', 'en-US'])).toBe('fr')
  expect(detectLang(['en-GB', 'fr'])).toBe('en')
  expect(detectLang(['de-DE', 'fr-CH', 'en'])).toBe('fr')
  expect(detectLang(['FR'])).toBe('fr')
  expect(detectLang(['de', 'ja'])).toBe('en')
  expect(detectLang([])).toBe('en')
})
