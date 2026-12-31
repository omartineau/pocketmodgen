/**
 * Place de chaque page sur la feuille A4 en paysage, face imprimée visible.
 *
 *        ┌─────┬─────┬─────┬─────┐
 *        │  7  │  6  │  5  │  4  │   tête en bas
 *        ├─────┼─────┴─────┼─────┤   ← la coupe suit le trait plein du milieu
 *        │  8  │  1  │  2  │  3  │   à l'endroit
 *        └─────┴─────┴─────┴─────┘
 *
 * Le haut de chaque page touche le pli central, le bas touche le bord extérieur de la feuille.
 * Une fois plié, le livret est donc fermé en haut et s'ouvre vers le bas.
 */

export const SHEET = { width: 297, height: 210 }
export const PAGE = { width: SHEET.width / 4, height: SHEET.height / 2 }

export interface Placement {
  /** Numéro de page dans le livret, de 1 (couverture) à 8 (dos). */
  page: number
  column: number
  row: number
  upsideDown: boolean
}

const TOP = [7, 6, 5, 4]
const BOTTOM = [8, 1, 2, 3]

export const PLACEMENTS: Placement[] = [
  ...TOP.map((page, column) => ({ page, column, row: 0, upsideDown: true })),
  ...BOTTOM.map((page, column) => ({ page, column, row: 1, upsideDown: false })),
]

/** Transformation SVG qui amène une page (origine en haut à gauche) à sa place sur la feuille. */
export function placementTransform({ column, row, upsideDown }: Placement): string {
  const x = column * PAGE.width
  const y = row * PAGE.height
  return upsideDown ? `translate(${x + PAGE.width} ${y + PAGE.height}) rotate(180)` : `translate(${x} ${y})`
}
