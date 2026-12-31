import { useState } from 'preact/hooks'
import type { Booklet } from '../booklet'
import { findPage } from '../catalog'
import { useT, type Localized } from '../i18n'
import { PagePreview, Sheet } from '../Sheet'
import type { Week } from '../week'
import { readDrag, startDrag } from './dnd'

interface Props {
  booklet: Booklet
  week: Week
  selected: number
  onSelect: (index: number) => void
  onSwap: (from: number, to: number) => void
  onDropPage: (page: string, index: number) => void
  onMarks: (marks: boolean) => void
  onCorners: (corners: boolean) => void
}

/** Le livret ouvert à plat : l'extérieur d'abord, puis les trois doubles pages intérieures. */
const SPREADS = [
  [7, 0],
  [1, 2],
  [3, 4],
  [5, 6],
]

const CAPTIONS: Record<number, Localized> = {
  0: { fr: 'Couverture', en: 'Front cover' },
  7: { fr: 'Dos', en: 'Back cover' },
}

export function Board(props: Props) {
  const { booklet, week } = props
  const t = useT()
  const [view, setView] = useState<'booklet' | 'sheet'>('booklet')
  return (
    <section class="board" aria-label={t({ fr: 'Aperçu', en: 'Preview' })}>
      <div class="board-bar">
        <div class="switch" role="group" aria-label={t({ fr: 'Type d’aperçu', en: 'Preview type' })}>
          <button type="button" aria-pressed={view === 'booklet'} onClick={() => setView('booklet')}>
            {t({ fr: 'Livret plié', en: 'Folded booklet' })}
          </button>
          <button type="button" aria-pressed={view === 'sheet'} onClick={() => setView('sheet')}>
            {t({ fr: 'Feuille A4', en: 'A4 sheet' })}
          </button>
        </div>
        <div class="marks">
          <label>
            <input type="checkbox" checked={booklet.marks} onChange={(e) => props.onMarks(e.currentTarget.checked)} />
            {t({ fr: 'Repères de pli et de coupe', en: 'Fold and cut marks' })}
          </label>
          <label>
            <input type="checkbox" checked={booklet.corners} onChange={(e) => props.onCorners(e.currentTarget.checked)} />
            {t({ fr: 'Coins arrondis', en: 'Rounded corners' })}
          </label>
        </div>
      </div>
      {view === 'sheet' ? (
        <div class="paper">
          <Sheet slots={booklet.slots} week={week} ink={booklet.ink} marks={booklet.marks} corners={booklet.corners} />
        </div>
      ) : (
        <div class={`spreads${booklet.corners ? ' rounded' : ''}`}>
          {SPREADS.map((pages) => (
            <div class="spread" key={pages[0]}>
              {pages.map((index) => (
                <BoardPage key={index} {...props} index={index} />
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function BoardPage({ booklet, week, selected, onSelect, onSwap, onDropPage, index }: Props & { index: number }) {
  const t = useT()
  const [over, setOver] = useState(false)
  const slot = booklet.slots[index]
  const page = findPage(slot.page)
  return (
    <div
      role="button"
      tabIndex={0}
      class={`board-page${over ? ' over' : ''}`}
      aria-pressed={selected === index}
      aria-label={t({ fr: 'Page {n} : {name}', en: 'Page {n}: {name}' }, { n: index + 1, name: page ? t(page.name) : '' })}
      draggable
      onClick={() => onSelect(index)}
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return
        e.preventDefault()
        onSelect(index)
      }}
      onDragStart={(e) => startDrag(e, { slot: index })}
      onDragOver={(e) => {
        e.preventDefault()
        setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setOver(false)
        const dragged = readDrag(e)
        if (!dragged) return
        if ('slot' in dragged) onSwap(dragged.slot, index)
        else onDropPage(dragged.page, index)
      }}
    >
      <PagePreview slot={slot} week={week} ink={booklet.ink} />
      <span class="caption">{index in CAPTIONS ? t(CAPTIONS[index]) : index + 1}</span>
    </div>
  )
}
