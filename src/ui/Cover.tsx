import { useRef, useState } from 'preact/hooks'
import { CoverDrawing, CoverSheet, DRAWING_BOX } from '../CoverSheet'
import { useLang, useT } from '../i18n'
import type { InkId } from '../ink'
import { buildPdf, download } from '../pdf'
import type { Week } from '../week'

/** La couverture à fabriquer, avec sa fiche à télécharger. L'aperçu est la fiche elle-même. */
export function Cover({ week, ink }: { week: Week; ink: InkId }) {
  const t = useT()
  const lang = useLang()
  const preview = useRef<HTMLButtonElement>(null)
  const [state, setState] = useState<'idle' | 'busy' | 'failed'>('idle')

  async function save() {
    setState('busy')
    const name = lang === 'fr' ? 'pocketmod-couverture' : 'pocketmod-cover'
    try {
      download(await buildPdf(preview.current!.querySelector('svg')!, name), `${name}.pdf`)
      setState('idle')
    } catch (error) {
      console.error(error)
      setState('failed')
    }
  }

  return (
    <section class="cover">
      <svg class="cover-drawing" viewBox={DRAWING_BOX} aria-hidden="true">
        <CoverDrawing week={week} ink={ink} light />
      </svg>
      <div class="cover-text">
        <h2>{t({ fr: 'Une couverture pour mon livret', en: 'A cover for my booklet' })}</h2>
        <p>
          {t({
            fr: 'Une pochette plastique fine et un cordon protègent le livret, et tu peux toujours écrire sur toutes les pages. La couverture se garde : chaque semaine, glisse le nouveau livret sous le cordon.',
            en: 'A thin plastic folder and a cord protect the booklet, and you can still write on every page. Keep the cover: each week, slide the new booklet under the cord.',
          })}
        </p>
        <p>
          {/* Un nombre ne se sépare pas de son unité en fin de ligne. */}
          {t({
            fr: 'Il te faut une pochette A4 fine (0,12 à 0,20 mm), 40 cm de cordon et une goutte de colle.',
            en: 'You need a thin A4 plastic folder (0.12 to 0.20 mm), 40 cm of cord and a drop of glue.',
          }).replace(/(\d) /g, '$1\u00a0')}
        </p>
        <button type="button" class="on-mat strong" disabled={state === 'busy'} onClick={save}>
          {state === 'busy' ? t({ fr: 'Création…', en: 'Creating…' }) : t({ fr: 'Télécharger le patron (PDF)', en: 'Download the template (PDF)' })}
        </button>
        <p role="status" hidden={state !== 'failed'}>
          {t({ fr: 'Le patron n’a pas pu être créé. Vérifie ta connexion et réessaie.', en: 'The template could not be created. Check your connection and try again.' })}
        </p>
      </div>
      {/* Même action que le bouton : inutile de l'annoncer deux fois. */}
      <button ref={preview} type="button" class="cover-preview" tabIndex={-1} aria-hidden="true" disabled={state === 'busy'} onClick={save}>
        <CoverSheet week={week} />
      </button>
    </section>
  )
}
