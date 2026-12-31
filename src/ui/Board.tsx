import { useState } from 'preact/hooks'
import type { Booklet } from '../booklet'
import { findPage } from '../catalog'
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
}

/** Le livret ouvert à plat : l'extérieur d'abord, puis les trois doubles pages intérieures. */
const SPREADS = [
  { pages: [7, 0], captions: ['Dos', 'Couverture'] },
  { pages: [1, 2], captions: ['2', '3'] },
  { pages: [3, 4], captions: ['4', '5'] },
  { pages: [5, 6], captions: ['6', '7'] },
]

export function Board(props: Props) {
  const { booklet, week } = props
  const [view, setView] = useState<'booklet' | 'sheet'>('booklet')
  return (
    <section class="board" aria-label="Aperçu">
      <div class="board-bar">
        <div class="switch" role="group" aria-label="Type d’aperçu">
          <button type="button" aria-pressed={view === 'booklet'} onClick={() => setView('booklet')}>
            Livret plié
          </button>
          <button type="button" aria-pressed={view === 'sheet'} onClick={() => setView('sheet')}>
            Feuille A4
          </button>
        </div>
        <label class="marks">
          <input type="checkbox" checked={booklet.marks} onChange={(e) => props.onMarks(e.currentTarget.checked)} />
          Repères de pli et de coupe
        </label>
      </div>
      {view === 'sheet' ? (
        <div class="paper">
          <Sheet slots={booklet.slots} week={week} ink={booklet.ink} marks={booklet.marks} />
        </div>
      ) : (
        <div class="spreads">
          {SPREADS.map(({ pages, captions }) => (
            <div class="spread" key={pages[0]}>
              {pages.map((index, side) => (
                <BoardPage key={index} {...props} index={index} caption={captions[side]} />
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function BoardPage({ booklet, week, selected, onSelect, onSwap, onDropPage, index, caption }: Props & { index: number; caption: string }) {
  const [over, setOver] = useState(false)
  const slot = booklet.slots[index]
  return (
    <div
      role="button"
      tabIndex={0}
      class={`board-page${over ? ' over' : ''}`}
      aria-pressed={selected === index}
      aria-label={`Page ${index + 1} : ${findPage(slot.page)?.name ?? ''}`}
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
      <span class="caption">{caption}</span>
    </div>
  )
}
