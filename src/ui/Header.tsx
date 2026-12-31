import { LANG_NAMES, useLang, useT, type Lang } from '../i18n'
import { INKS, type InkId } from '../ink'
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
}

export function Header(p: Props) {
  const t = useT()
  const lang = useLang()
  const other: Lang = lang === 'fr' ? 'en' : 'fr'
  return (
    <header class="header">
      <h1 class="brand">Pocketmod</h1>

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
