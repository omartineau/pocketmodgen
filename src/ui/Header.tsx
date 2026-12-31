import { LANG_NAMES, otherLang, useLang, useT, type Lang } from '../i18n'
import { INKS, type InkId } from '../ink'
import { NAME, TAGLINE } from '../site'
import { weekRange, type Week } from '../week'

interface Props {
  week: Week
  /** Décalage en semaines ; 0 revient à la semaine proposée. */
  onWeek: (by: number) => void
  ink: InkId
  onInk: (ink: InkId) => void
  canUndo: boolean
  onUndo: () => void
  onShare: () => void
  onPdf: () => void
  busy: boolean
  onPrint: () => void
  onLang: (lang: Lang) => void
  onIntro: () => void
}

export function Header(p: Props) {
  const t = useT()
  const lang = useLang()
  const other = otherLang(lang)
  return (
    <header class="header">
      <div class="brand">
        <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={40} height={40} />
        <h1>
          {NAME} <small>{TAGLINE}</small>
        </h1>
        <button
          type="button"
          class="help"
          title={t({ fr: 'C’est quoi, un pocketmod ?', en: 'What is a pocketmod?' })}
          aria-label={t({ fr: 'C’est quoi, un pocketmod ?', en: 'What is a pocketmod?' })}
          onClick={p.onIntro}
        >
          ?
        </button>
      </div>

      <div class="week" role="group" aria-label={t({ fr: 'Semaine du livret', en: 'Week of the booklet' })}>
        <button type="button" class="icon" aria-label={t({ fr: 'Semaine précédente', en: 'Previous week' })} onClick={() => p.onWeek(-1)}>
          ‹
        </button>
        <button type="button" class="week-name" title={t({ fr: 'Revenir à la semaine proposée', en: 'Back to the suggested week' })} onClick={() => p.onWeek(0)}>
          <strong>{t({ fr: `Semaine ${p.week.number}`, en: `Week ${p.week.number}` })}</strong>
          <span>{weekRange(p.week, lang)}</span>
        </button>
        <button type="button" class="icon" aria-label={t({ fr: 'Semaine suivante', en: 'Next week' })} onClick={() => p.onWeek(1)}>
          ›
        </button>
      </div>

      <fieldset class="pen">
        <legend class="sr-only">{t({ fr: 'Couleur de l’encre', en: 'Ink color' })}</legend>
        {(Object.keys(INKS) as InkId[]).map((id) => (
          <label key={id} style={{ '--slider': INKS[id].color }} title={t(INKS[id].label)}>
            <input type="radio" name="ink" value={id} checked={p.ink === id} onChange={() => p.onInk(id)} />
            <span class="sr-only">{t(INKS[id].label)}</span>
          </label>
        ))}
        <span class="pen-name" aria-hidden="true">
          {t(INKS[p.ink].label)}
        </span>
      </fieldset>

      <div class="actions">
        <button type="button" class="quiet" lang={other} onClick={() => p.onLang(other)}>
          {LANG_NAMES[other]}
        </button>
        <button type="button" class="quiet" disabled={!p.canUndo} onClick={p.onUndo}>
          {t({ fr: 'Annuler', en: 'Undo' })}
        </button>
        <button type="button" class="quiet" onClick={p.onShare}>
          {t({ fr: 'Copier le lien', en: 'Copy link' })}
        </button>
        <button type="button" class="secondary" disabled={p.busy} onClick={p.onPdf}>
          {p.busy ? t({ fr: 'Création…', en: 'Creating…' }) : t({ fr: 'Télécharger le PDF', en: 'Download PDF' })}
        </button>
        <button type="button" class="primary" onClick={p.onPrint}>
          {t({ fr: 'Imprimer', en: 'Print' })}
        </button>
      </div>
    </header>
  )
}
