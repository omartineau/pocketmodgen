import { useState } from 'preact/hooks'
import { replaceSlot, slotsOf, swapSlots, type Booklet, type Slot } from '../booklet'
import type { Goal } from '../goals'
import type { InkId } from '../ink'
import { buildPdf, download } from '../pdf'
import { Sheet } from '../Sheet'
import { shareUrl, useBooklet } from '../store'
import { defaultWeek, shiftWeek } from '../week'
import { Board } from './Board'
import { Editor } from './Editor'
import { FoldingSteps } from './FoldingSteps'
import { Header } from './Header'
import { Library } from './Library'

const PRINT_SHEET_ID = 'print-sheet'

export function App() {
  const { booklet, change, undo, canUndo, fromLink } = useBooklet()
  const [week, setWeek] = useState(() => defaultWeek(new Date()))
  const [selected, setSelected] = useState(1)
  const [message, setMessage] = useState(
    fromLink ? 'Livret ouvert depuis un lien. « Annuler » ramène celui que tu avais avant.' : '',
  )
  const [busy, setBusy] = useState(false)

  const set = (patch: Partial<Booklet>) => change((b) => ({ ...b, ...patch }))
  const pickGoal = (goal: Goal) => set({ goal: goal.id, slots: slotsOf(goal) })
  const putPage = (page: string, index: number) => {
    change((b) => replaceSlot(b, index, { page, values: {} }))
    setSelected(index)
  }
  const swap = (a: number, b: number) => {
    if (a === b) return
    change((current) => swapSlots(current, a, b))
    setSelected(b)
  }
  const edit = (slot: Slot, field: string) => change((b) => replaceSlot(b, selected, slot), `${selected}:${slot.page}:${field}`)

  async function savePdf() {
    setBusy(true)
    setMessage('')
    const name = `pocketmod-${week.year}-S${String(week.number).padStart(2, '0')}`
    try {
      const sheet = document.getElementById(PRINT_SHEET_ID) as unknown as SVGElement
      download(await buildPdf(sheet, name), `${name}.pdf`)
    } catch (error) {
      console.error(error)
      setMessage('Le PDF n’a pas pu être créé. Utilise « Imprimer », puis « Enregistrer au format PDF ».')
    } finally {
      setBusy(false)
    }
  }

  async function share() {
    const url = shareUrl(booklet)
    try {
      await navigator.clipboard.writeText(url)
      setMessage('Lien copié. Il contient les pages choisies et les textes saisis.')
    } catch {
      // Presse-papiers indisponible, par exemple hors HTTPS.
      window.prompt('Copie ce lien :', url)
    }
  }

  return (
    <>
      <div class="app">
        <Header
          week={week}
          onWeek={(by) => setWeek((w) => (by === 0 ? defaultWeek(new Date()) : shiftWeek(w, by)))}
          ink={booklet.ink}
          onInk={(ink: InkId) => set({ ink })}
          canUndo={canUndo}
          onUndo={() => {
            undo()
            setMessage('')
          }}
          onShare={share}
          onPdf={savePdf}
          busy={busy}
          onPrint={() => window.print()}
        />
        <p class="message" role="status" hidden={!message}>
          {message}
          <button type="button" class="link" onClick={() => setMessage('')}>
            Fermer
          </button>
        </p>
        <main class="layout">
          <Library booklet={booklet} week={week} selected={selected} onGoal={pickGoal} onPage={(page) => putPage(page, selected)} />
          <div class="mat">
            <Board
              booklet={booklet}
              week={week}
              selected={selected}
              onSelect={setSelected}
              onSwap={swap}
              onDropPage={putPage}
              onMarks={(marks) => set({ marks })}
            />
            <FoldingSteps />
          </div>
          <Editor
            key={`${selected}:${booklet.slots[selected].page}`}
            slot={booklet.slots[selected]}
            index={selected}
            week={week}
            ink={booklet.ink}
            onEdit={edit}
            onMove={(by) => swap(selected, selected + by)}
          />
        </main>
      </div>
      <div class="print-only" aria-hidden="true">
        <Sheet id={PRINT_SHEET_ID} slots={booklet.slots} week={week} ink={booklet.ink} marks={booklet.marks} />
      </div>
    </>
  )
}
