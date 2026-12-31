import { useState } from 'preact/hooks'
import { useLang, useT } from '../i18n'
import { buildPrompt } from '../prompt'
import { AUTHOR_URL, AUTHORS, REPO } from '../site'
import { CopyPrompt } from './CopyPrompt'

export function OwnVersion() {
  const t = useT()
  const lang = useLang()
  const [wish, setWish] = useState('')

  return (
    <section class="own-version">
      <h2>{t({ fr: 'Faire ma propre version', en: 'Make my own version' })}</h2>
      <p>
        {t({
          fr: 'Pas besoin de savoir coder. Dis ce que tu veux changer, copie le prompt et colle-le dans ton IA (Claude Code, Codex, Cursor…). Elle copie le projet sur ton compte GitHub, fait les changements et publie ton site.',
          en: 'No coding needed. Say what you want to change, copy the prompt and paste it into your AI (Claude Code, Codex, Cursor…). It copies the project to your GitHub account, makes the changes and publishes your site.',
        })}
      </p>
      <label class="wish">
        <span>{t({ fr: 'Ce que je veux changer', en: 'What I want to change' })}</span>
        <textarea
          rows={2}
          value={wish}
          placeholder={t({
            fr: 'Par exemple : une page pour suivre l’arrosage de mes plantes, et du violet comme couleur',
            en: 'For example: a page to track watering my plants, and purple as a color',
          })}
          onInput={(e) => setWish(e.currentTarget.value)}
        />
      </label>
      <CopyPrompt
        prompt={buildPrompt(wish, lang)}
        button="on-mat strong"
        done={t({ fr: 'Il ne reste qu’à le coller dans ton IA.', en: 'Now paste it into your AI.' })}
      >
        <a class="on-mat" href={REPO} target="_blank" rel="noopener">
          {t({ fr: 'Voir le code sur GitHub', en: 'See the code on GitHub' })}
        </a>
      </CopyPrompt>
      <p class="credit">
        <span>
          {t({ fr: 'Créé par {a} et {b}', en: 'Created by {a} and {b}' }, { a: AUTHORS[0], b: AUTHORS[1] })}
        </span>{' '}
        <a href={AUTHOR_URL} target="_blank" rel="noopener">
          {new URL(AUTHOR_URL).host}
        </a>
      </p>
    </section>
  )
}
