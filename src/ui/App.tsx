import { useCallback, useEffect, useLayoutEffect, useState } from 'preact/hooks'
import { replaceSlot, slotsOf, swapSlots, type Booklet, type Slot } from '../booklet'
import { copyText } from '../clipboard'
import type { Goal } from '../goals'
import { LangContext, translate, type Lang, type Localized, type Translate } from '../i18n'
import type { InkId } from '../ink'
import { useLangSetting } from '../language'
import type { OpenedLink } from '../link'
import { buildPdf, download } from '../pdf'
import { Sheet } from '../Sheet'
import { NAME, TAGLINE } from '../site'
import { shareUrl, takeLink, useBooklet } from '../store'
import { defaultWeek, shiftWeek, weekId } from '../week'
import { AiDialog } from './AiDialog'
import { Board } from './Board'
import { Cover } from './Cover'
import { Editor } from './Editor'
import { FoldingSteps } from './FoldingSteps'
import { Footer } from './Footer'
import { Header } from './Header'
import { Intro, introSeen } from './Intro'
import { Library } from './Library'
import { OwnVersion } from './OwnVersion'

const PRINT_SHEET_ID = 'print-sheet'

const MESSAGES = {
  fromLink: {
    fr: 'Livret ouvert depuis un lien. « Annuler » ramène celui que tu avais avant.',
    en: 'Booklet opened from a link. “Undo” brings back the one you had before.',
  },
  fromPartialLink: {
    fr: 'Livret ouvert depuis un lien, mais une partie n’a pas trouvé sa place : page inconnue, texte mal rangé ou liste trop longue. Relis les pages avant d’imprimer.',
    en: 'Booklet opened from a link, but part of it did not fit: unknown page, misplaced text or a list that is too long. Check the pages before printing.',
  },
  pdfFailed: {
    fr: 'Le PDF n’a pas pu être créé. Utilise « Imprimer », puis « Enregistrer au format PDF ».',
    en: 'The PDF could not be created. Use “Print”, then “Save as PDF”.',
  },
  linkCopied: {
    fr: 'Lien copié. Il contient les pages choisies et les textes saisis.',
    en: 'Link copied. It holds the pages you chose and the text you typed.',
  },
  langFailed: {
    fr: 'Cette langue n’a pas pu être chargée. Vérifie ta connexion, puis choisis-la à nouveau.',
    en: 'This language could not be loaded. Check your connection, then choose it again.',
  },
} satisfies Record<string, Localized>

type MessageId = keyof typeof MESSAGES
const linkMessage = ({ partial }: OpenedLink): MessageId | null => (partial ? 'fromPartialLink' : 'fromLink')

export function App({ initialLang }: { initialLang: Lang }) {
  const [link] = useState(takeLink)
  const { booklet, change, undo, canUndo } = useBooklet(link?.booklet)
  const [week, setWeek] = useState(() => link?.week ?? defaultWeek(new Date()))
  const [selected, setSelected] = useState(1)
  const [message, setMessage] = useState(link && linkMessage(link))
  const [lang, setLang] = useLangSetting(
    initialLang,
    useCallback(() => setMessage('langFailed'), []),
  )
  const t: Translate = (text, variables) => translate(lang, text, variables)
  const [busy, setBusy] = useState(false)
  const [introOpen, setIntroOpen] = useState(() => !introSeen())
  const [aiOpen, setAiOpen] = useState(false)
  const [wish, setWish] = useState('')

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.title = `${NAME} · ${TAGLINE}`
  }, [lang])

  // Un lien collé dans un onglet déjà ouvert ne recharge pas la page.
  useEffect(() => {
    const open = () => {
      const opened = takeLink()
      if (!opened) return
      change(() => opened.booklet)
      if (opened.week) setWeek(opened.week)
      setMessage(linkMessage(opened))
      setAiOpen(false)
    }
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [change])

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
    setMessage(null)
    const name = `pocketmod-${weekId(week)}`
    try {
      const sheet = document.getElementById(PRINT_SHEET_ID) as unknown as SVGSVGElement
      download(await buildPdf(sheet, name), `${name}.pdf`)
    } catch (error) {
      console.error(error)
      setMessage('pdfFailed')
    } finally {
      setBusy(false)
    }
  }

  async function share() {
    const url = shareUrl(booklet)
    if (await copyText(url)) setMessage('linkCopied')
    else window.prompt(t({ fr: 'Copie ce lien :', en: 'Copy this link:' }), url)
  }

  return (
    <LangContext.Provider value={lang}>
      <div class="app">
        <Header
          week={week}
          onWeek={(by) => setWeek((w) => (by === 0 ? defaultWeek(new Date()) : shiftWeek(w, by)))}
          ink={booklet.ink}
          onInk={(ink: InkId) => set({ ink })}
          canUndo={canUndo}
          onUndo={() => {
            undo()
            setMessage(null)
          }}
          onShare={share}
          onPdf={savePdf}
          busy={busy}
          onPrint={() => window.print()}
          onLang={setLang}
          onIntro={() => setIntroOpen(true)}
        />
        <p class="message" role="status" hidden={!message}>
          {message && t(MESSAGES[message])}
          <button type="button" class="link" onClick={() => setMessage(null)}>
            {t({ fr: 'Fermer', en: 'Close' })}
          </button>
        </p>
        <main class="layout">
          <Library booklet={booklet} week={week} selected={selected} onGoal={pickGoal} onPage={(page) => putPage(page, selected)} onAi={() => setAiOpen(true)} />
          <div class="mat">
            <Board
              booklet={booklet}
              week={week}
              selected={selected}
              onSelect={setSelected}
              onSwap={swap}
              onDropPage={putPage}
              onMarks={(marks) => set({ marks })}
              onCorners={(corners) => set({ corners })}
            />
            <FoldingSteps corners={booklet.corners} />
            <Cover week={week} ink={booklet.ink} />
            <OwnVersion />
            <Footer />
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
        {aiOpen && <AiDialog booklet={booklet} week={week} wish={wish} onWish={setWish} onClose={() => setAiOpen(false)} />}
        {introOpen && <Intro onClose={() => setIntroOpen(false)} onLang={setLang} />}
      </div>
      <div class="print-only" aria-hidden="true">
        <Sheet id={PRINT_SHEET_ID} slots={booklet.slots} week={week} ink={booklet.ink} marks={booklet.marks} corners={booklet.corners} />
      </div>
    </LangContext.Provider>
  )
}
