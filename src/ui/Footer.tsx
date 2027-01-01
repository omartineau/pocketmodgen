import { useT } from '../i18n'
import { AUTHOR_URL, AUTHORS, NAME, REPO } from '../site'

export function Footer() {
  const t = useT()
  return (
    <footer class="footer">
      <p>
        <strong>{NAME}</strong>
        <span>{t({ fr: 'Créé par {a} et {b}', en: 'Created by {a} and {b}' }, { a: AUTHORS[0], b: AUTHORS[1] })}</span>
      </p>
      <p>
        <a href={REPO} target="_blank" rel="noopener">
          {t({ fr: 'Voir le code sur GitHub', en: 'See the code on GitHub' })}
        </a>
        <a href={AUTHOR_URL} target="_blank" rel="noopener">
          {new URL(AUTHOR_URL).host}
        </a>
      </p>
    </footer>
  )
}
