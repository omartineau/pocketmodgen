import { createContext } from 'preact'
import { useContext } from 'preact/hooks'

/** Les encres du stylo quatre couleurs. Une seule encre par livret. */
export const INKS = {
  noir: { label: 'Noir', color: '#1d1d21' },
  bleu: { label: 'Bleu', color: '#1c3f9e' },
  rouge: { label: 'Rouge', color: '#b51f2e' },
  vert: { label: 'Vert', color: '#0b6b3a' },
} as const

export type InkId = keyof typeof INKS

export interface Ink {
  /** Titres, textes, cases. */
  full: string
  /** Lignes d'écriture et trames. */
  line: string
  /** Aplats légers. */
  tint: string
}

/** Mélange avec du blanc. On évite l'opacité : une couleur pleine s'imprime partout pareil. */
function mix(hex: string, amount: number): string {
  const channel = (i: number) => {
    const value = parseInt(hex.slice(i, i + 2), 16)
    return Math.round(255 - (255 - value) * amount)
      .toString(16)
      .padStart(2, '0')
  }
  return `#${channel(1)}${channel(3)}${channel(5)}`
}

export const inkTones = (id: InkId): Ink => ({
  full: INKS[id].color,
  line: mix(INKS[id].color, 0.45),
  tint: mix(INKS[id].color, 0.09),
})

export const InkContext = createContext<Ink>(inkTones('noir'))
export const useInk = () => useContext(InkContext)
