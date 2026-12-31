import type { Booklet } from '../booklet'
import { useLang, useT } from '../i18n'
import { fillPrompt } from '../guide'
import { siteUrl } from '../store'
import type { Week } from '../week'
import { CopyPrompt } from './CopyPrompt'
import { Modal } from './Modal'

interface Props {
  booklet: Booklet
  week: Week
  wish: string
  onWish: (wish: string) => void
  onClose: () => void
}

/** Prépare le message à donner à une IA, qui répond par un lien vers le livret rempli. */
export function AiDialog({ booklet, week, wish, onWish, onClose }: Props) {
  const t = useT()
  const lang = useLang()
  return (
    <Modal title={t({ fr: 'Remplir avec mon IA', en: 'Fill it with my AI' })} onClose={onClose}>
      <p>
        {t({
          fr: 'Raconte ta semaine, copie le prompt et colle-le dans ton IA (Claude, ChatGPT, Gemini…). Elle choisit les pages, les remplit et te donne un lien qui ouvre ton livret ici, prêt à imprimer.',
          en: 'Describe your week, copy the prompt and paste it into your AI (Claude, ChatGPT, Gemini…). It picks the pages, fills them in and gives you a link that opens your booklet here, ready to print.',
        })}
      </p>
      <label class="wish">
        <span>{t({ fr: 'Ma semaine', en: 'My week' })}</span>
        <textarea
          rows={5}
          autofocus
          value={wish}
          placeholder={t({
            fr: 'Par exemple : rendre le dossier mardi, courir deux fois, anniversaire de Léa samedi, et je veux me coucher plus tôt',
            en: 'For example: hand in the report on Tuesday, go running twice, Leah’s birthday on Saturday, and I want to go to bed earlier',
          })}
          onInput={(e) => onWish(e.currentTarget.value)}
        />
      </label>
      <CopyPrompt
        prompt={fillPrompt({ wish, site: siteUrl(), booklet, week }, lang)}
        button="primary"
        done={t({ fr: 'Colle-le dans ton IA, puis ouvre le lien qu’elle te donne.', en: 'Paste it into your AI, then open the link it gives you.' })}
      />
      <p class="hint">
        {t({
          fr: 'Le prompt contient aussi ton livret actuel. Rien n’est envoyé à ce site : seule l’IA où tu le colles lit tes textes.',
          en: 'The prompt also contains your current booklet. Nothing is sent to this site: only the AI you paste it into reads your text.',
        })}
      </p>
    </Modal>
  )
}
