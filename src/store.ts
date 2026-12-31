import { useCallback, useLayoutEffect, useState } from 'preact/hooks'
import { defaultBooklet, encodeBooklet, parseBooklet, type Booklet } from './booklet'
import { parseLink, type OpenedLink } from './link'

const STORAGE_KEY = 'pocketmod'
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

/** Lit le livret porté par l'adresse, puis retire l'ancre pour qu'un rechargement n'écrase pas les modifications suivantes. */
export function takeLink(): OpenedLink | null {
  const link = parseLink(window.location.hash)
  if (link) history.replaceState(null, '', window.location.pathname + window.location.search)
  return link
}

function initialState(opened: Booklet | undefined): State {
  const stored = readStorage()
  if (opened) return { booklet: opened, past: stored ? [stored] : [], lastTag: null }
  return { booklet: stored ?? defaultBooklet(), past: [], lastTag: null }
}

export function useBooklet(opened?: Booklet) {
  const [state, setState] = useState<State>(() => initialState(opened))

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

  return { booklet: state.booklet, change, undo, canUndo: state.past.length > 0 }
}

/** Adresse du site ouvert, sans ancre. */
export const siteUrl = () => window.location.origin + window.location.pathname

export const shareUrl = (booklet: Booklet) => `${siteUrl()}#livret=${encodeBooklet(booklet)}`
