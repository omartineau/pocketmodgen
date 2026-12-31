import { useLang, useT } from '../i18n'

const REPO = 'https://github.com/omartineau/pocketmodgen'
const GUIDE = {
  fr: `${REPO}/blob/main/README.md#ajouter-une-page-au-catalogue`,
  en: `${REPO}/blob/main/README.en.md#add-a-page-to-the-catalog`,
}

export function OwnVersion() {
  const t = useT()
  const lang = useLang()
  return (
    <section class="own-version">
      <h2>{t({ fr: 'Fais ta propre version', en: 'Make your own version' })}</h2>
      <p>
        {t({
          fr: 'Le code est libre, sous licence MIT. Copie le projet, dessine tes pages, change les objectifs, ou propose tes idées pour que tout le monde en profite. Une page du catalogue, c’est un seul fichier.',
          en: 'The code is open, under the MIT license. Copy the project, draw your own pages, change the goals, or send in your ideas so everyone gets them. A catalog page is a single file.',
        })}
      </p>
      <div class="own-version-links">
        <a class="on-mat strong" href={REPO} target="_blank" rel="noopener">
          {t({ fr: 'Voir le code sur GitHub', en: 'See the code on GitHub' })}
        </a>
        <a class="on-mat" href={`${REPO}/fork`} target="_blank" rel="noopener">
          {t({ fr: 'Créer ma copie', en: 'Create my copy' })}
        </a>
        <a class="on-mat" href={GUIDE[lang]} target="_blank" rel="noopener">
          {t({ fr: 'Ajouter une page', en: 'Add a page' })}
        </a>
      </div>
    </section>
  )
}
