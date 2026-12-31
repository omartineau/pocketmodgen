import { useCallback, useLayoutEffect, useState } from 'preact/hooks'
import { decodeBooklet, defaultBooklet, encodeBooklet, parseBooklet, type Booklet } from './booklet'

const STORAGE_KEY = 'pocketmod'
const HASH_PREFIX = '#livret='
const MAX_HISTORY = 50

function readStorage(): Booklet | null {
  try {
    return parseBooklet(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null'))
  } catch {
    return null
  }
}

interface State {
  booklet: Booklet
  past: Booklet[]
  /** Nature du dernier changement : les frappes dans un même champ forment une seule étape d'annulation. */
  lastTag: string | null
}

function initialState(): State & { fromLink: boolean } {
  const stored = readStorage()
  const { hash } = window.location
  const shared = hash.startsWith(HASH_PREFIX) ? decodeBooklet(hash.slice(HASH_PREFIX.length)) : null
  if (shared) {
    // On retire l'ancre pour qu'un rechargement n'écrase pas les modifications suivantes.
    history.replaceState(null, '', window.location.pathname + window.location.search)
    return { booklet: shared, past: stored ? [stored] : [], lastTag: null, fromLink: true }
  }
  return { booklet: stored ?? defaultBooklet(), past: [], lastTag: null, fromLink: false }
}

export function useBooklet() {
  const [initial] = useState(initialState)
  const [state, setState] = useState<State>(initial)

  // Avant l'affichage : fermer l'onglet juste après un changement ne le perd pas.
  useLayoutEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.booklet))
    } catch {
      // Stockage bloqué ou plein : l'outil reste utilisable, sans mémoire d'une visite à l'autre.
    }
  }, [state.booklet])

  const change = useCallback((update: (b: Booklet) => Booklet, tag: string | null = null) => {
    setState((s) => {
      const merge = tag !== null && tag === s.lastTag
      return {
        booklet: update(s.booklet),
        past: merge ? s.past : [...s.past, s.booklet].slice(-MAX_HISTORY),
        lastTag: tag,
      }
    })
  }, [])

  const undo = useCallback(() => {
    setState((s) => (s.past.length ? { booklet: s.past[s.past.length - 1], past: s.past.slice(0, -1), lastTag: null } : s))
  }, [])

  return { booklet: state.booklet, change, undo, canUndo: state.past.length > 0, fromLink: initial.fromLink }
}

export const shareUrl = (booklet: Booklet) =>
  `${window.location.origin}${window.location.pathname}${HASH_PREFIX}${encodeBooklet(booklet)}`
