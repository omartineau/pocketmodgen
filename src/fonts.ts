import displayUrl from './fonts/BricolageGrotesque-ExtraBold.ttf?url'
import textUrl from './fonts/InstrumentSans-Medium.ttf?url'
import boldUrl from './fonts/InstrumentSans-Bold.ttf?url'

/**
 * Une famille par graisse : le navigateur et le PDF retrouvent ainsi la police par son seul nom.
 * Format TTF, car jsPDF ne lit pas le WOFF2.
 */
export const FONTS = {
  display: { family: 'PMDisplay', url: displayUrl },
  text: { family: 'PMText', url: textUrl },
  bold: { family: 'PMBold', url: boldUrl },
} as const

export type FontId = keyof typeof FONTS

export async function loadFonts(): Promise<void> {
  await Promise.all(
    Object.values(FONTS).map(async ({ family, url }) => {
      const face = new FontFace(family, `url("${url}")`)
      document.fonts.add(await face.load())
    }),
  )
}

const context = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d')

/** Largeur d'un texte, dans l'unité de `size`. */
export function textWidth(text: string, size: number, font: FontId): number {
  if (!context) return text.length * size * 0.5
  context.font = `100px ${FONTS[font].family}`
  return (context.measureText(text).width / 100) * size
}

/** Coupe un texte en lignes, puis à `maxLines` avec des points de suspension. */
export function wrapText(text: string, size: number, font: FontId, width: number, maxLines: number): string[] {
  const lines: string[] = []
  for (const paragraph of text.split('\n')) {
    let line = ''
    for (const word of paragraph.split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word
      if (line && textWidth(candidate, size, font) > width) {
        lines.push(line)
        line = word
      } else {
        line = candidate
      }
    }
    lines.push(line)
  }
  if (lines.length <= maxLines) return lines.map((l) => truncate(l, size, font, width))
  const kept = lines.slice(0, maxLines)
  kept[maxLines - 1] = truncate(`${kept[maxLines - 1]} ${lines[maxLines]}`, size, font, width)
  return kept.map((l) => truncate(l, size, font, width))
}

export function truncate(text: string, size: number, font: FontId, width: number): string {
  if (textWidth(text, size, font) <= width) return text
  let cut = text
  while (cut && textWidth(`${cut}…`, size, font) > width) cut = cut.slice(0, -1)
  return `${cut.trimEnd()}…`
}
