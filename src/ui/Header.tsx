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
}

export function Header(p: Props) {
  return (
    <header class="header">
      <h1 class="brand">Pocketmod</h1>

      <div class="week" role="group" aria-label="Semaine du livret">
        <button type="button" class="icon" aria-label="Semaine précédente" onClick={() => p.onWeek(-1)}>
          ‹
        </button>
        <button type="button" class="week-name" title="Revenir à la semaine proposée" onClick={() => p.onWeek(0)}>
          <strong>Semaine {p.week.number}</strong>
          <span>{weekRange(p.week)}</span>
        </button>
        <button type="button" class="icon" aria-label="Semaine suivante" onClick={() => p.onWeek(1)}>
          ›
        </button>
      </div>

      <fieldset class="pen">
        <legend class="sr-only">Couleur de l’encre</legend>
        {(Object.keys(INKS) as InkId[]).map((id) => (
          <label key={id} style={{ '--slider': INKS[id].color }} title={INKS[id].label}>
            <input type="radio" name="ink" value={id} checked={p.ink === id} onChange={() => p.onInk(id)} />
            <span class="sr-only">{INKS[id].label}</span>
          </label>
        ))}
        <span class="pen-name" aria-hidden="true">
          {INKS[p.ink].label}
        </span>
      </fieldset>

      <div class="actions">
        <button type="button" class="quiet" disabled={!p.canUndo} onClick={p.onUndo}>
          Annuler
        </button>
        <button type="button" class="quiet" onClick={p.onShare}>
          Copier le lien
        </button>
        <button type="button" class="secondary" disabled={p.busy} onClick={p.onPdf}>
          {p.busy ? 'Création…' : 'Télécharger le PDF'}
        </button>
        <button type="button" class="primary" onClick={p.onPrint}>
          Imprimer
        </button>
      </div>
    </header>
  )
}
