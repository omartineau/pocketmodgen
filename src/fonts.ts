import displayUrl from './fonts/BricolageGrotesque-ExtraBold.ttf?url'
import otherDisplayUrl from './fonts/Geologica-ExtraBold.ttf?url'
import otherTextUrl from './fonts/Geologica-Medium.ttf?url'
import otherBoldUrl from './fonts/Geologica-Bold.ttf?url'
import textUrl from './fonts/InstrumentSans-Medium.ttf?url'
import boldUrl from './fonts/InstrumentSans-Bold.ttf?url'
import type { Lang } from './i18n'

/** Une famille par graisse : le navigateur et le PDF retrouvent ainsi la police par son seul nom. */
export const FONTS = {
  display: { family: 'PMDisplay' },
  text: { family: 'PMText' },
  bold: { family: 'PMBold' },
} as const

export type FontId = keyof typeof FONTS
type FontFiles = Record<FontId, string>

/** Format TTF, car jsPDF ne lit pas le WOFF2. */
const LATIN: FontFiles = { display: displayUrl, text: textUrl, bold: boldUrl }
/** Pour les langues dont l'alphabet manque aux polices principales. */
const GREEK_AND_CYRILLIC: FontFiles = { display: otherDisplayUrl, text: otherTextUrl, bold: otherBoldUrl }

const filesFor = (lang: Lang) => (lang === 'el' || lang === 'bg' || lang === 'uk' ? GREEK_AND_CYRILLIC : LATIN)

let loaded: { files: FontFiles; faces: FontFace[] } | null = null

/** Installe les polices d'une langue sous les mêmes noms de famille que les précédentes. */
export async function loadFonts(lang: Lang): Promise<void> {
  const files = filesFor(lang)
  if (loaded?.files === files) return
  const faces = await Promise.all((Object.keys(FONTS) as FontId[]).map((id) => new FontFace(FONTS[id].family, `url("${files[id]}")`).load()))
  for (const face of loaded?.faces ?? []) document.fonts.delete(face)
  for (const face of faces) document.fonts.add(face)
  loaded = { files, faces }
}

/** Fichiers des polices affichées, pour les joindre au PDF. */
export const fontFiles = () => loaded?.files ?? LATIN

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
