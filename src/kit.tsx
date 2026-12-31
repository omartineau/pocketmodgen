/**
 * Briques de dessin des pages. Unité : le millimètre. Origine : coin haut gauche de la page.
 * N'utiliser que des attributs SVG (pas de classes CSS), pour que l'écran et le PDF soient identiques.
 */
import type { ComponentChildren } from 'preact'
import { FONTS, textWidth, truncate, wrapText, type FontId } from './fonts'
import { PAGE } from './imposition'
import { useInk, type Ink } from './ink'
import { useLang } from './i18n'
import { weekTag, type Week } from './week'

/** Zone utile. Les marges couvrent la bande que les imprimantes domestiques laissent blanche. */
export const LEFT = 6
export const RIGHT = PAGE.width - 6
export const TOP = 7.5
export const BOTTOM = PAGE.height - 6
export const WIDTH = RIGHT - LEFT
export const CENTER = PAGE.width / 2
/** Première ordonnée libre sous un `<Heading>`. */
export const BODY = 19

type Tone = keyof Ink

interface TextProps {
  x: number
  y: number
  size?: number
  font?: FontId
  anchor?: 'start' | 'middle' | 'end'
  tone?: Tone
  /** Largeur maximale : le texte est tronqué au-delà. */
  width?: number
  /** Réduit d'abord la taille, pour les textes du site, plus longs dans certaines langues. */
  fit?: boolean
  children: string | number
}

export function Text({ x, y, size = 2.9, font = 'text', anchor = 'start', tone = 'full', width, fit, children }: TextProps) {
  const ink = useInk()
  if (fit && width !== undefined) size = fitSize(String(children), size, font, width)
  const content = width === undefined ? String(children) : truncate(String(children), size, font, width)
  // Pas de `text-anchor` : svg2pdf arrondit les largeurs à l'unité, soit un décalage visible en millimètres.
  const shift = anchor === 'start' ? 0 : textWidth(content, size, font) * (anchor === 'end' ? 1 : 0.5)
  return (
    <text x={x - shift} y={y} font-size={size} font-family={FONTS[font].family} fill={ink[tone]}>
      {content}
    </text>
  )
}

/** La plus grande taille qui tient dans la largeur, sans descendre sous une fraction de la taille voulue. */
function fitSize(text: string, size: number, font: FontId, width: number, floor = 0.66): number {
  // Un soupçon de marge : à largeur exacte, l'arrondi ferait tronquer le texte.
  const fitting = (size * width * 0.99) / textWidth(text, size, font)
  return Math.max(size * floor, Math.min(size, fitting))
}

/** Texte sur plusieurs lignes, coupé aux mots. Avec `fit`, il rétrécit pour que le mot le plus long tienne. */
export function Paragraph({
  width,
  leading,
  maxLines,
  fit,
  children,
  ...text
}: Omit<TextProps, 'width' | 'children'> & { width: number; leading?: number; maxLines: number; children: string }) {
  const { size: wanted = 2.9, font = 'text' } = text
  const size = fit ? Math.min(...children.split(/\s+/).map((word) => fitSize(word, wanted, font, width, 0.5))) : wanted
  const step = ((leading ?? wanted * 1.3) * size) / wanted
  return (
    <>
      {wrapText(children, size, font, width, maxLines).map((line, i) => (
        <Text key={i} {...text} size={size} y={text.y + i * step}>
          {line}
        </Text>
      ))}
    </>
  )
}

/** Titre de page, avec le numéro de semaine à droite. */
export function Heading({ week, children }: { week?: Week; children: string }) {
  const lang = useLang()
  const available = WIDTH - (week ? 9 : 0)
  return (
    <>
      <Text x={LEFT} y={12.6} size={5.6} font="display" width={available} fit>
        {children}
      </Text>
      {week && (
        <Text x={RIGHT} y={12.6} size={2.7} font="bold" anchor="end">
          {weekTag(week, lang)}
        </Text>
      )}
      <Rule y={15.2} weight={0.55} tone="full" />
    </>
  )
}

export function Label(props: Omit<TextProps, 'font' | 'fit'>) {
  return <Text size={2.8} font="bold" fit {...props} />
}

/** Largeur d'un `<Label>`, pour placer ce qui le suit. */
export const labelWidth = (text: string, size = 2.8) => textWidth(text, size, 'bold')

/** Une étiquette, puis une ligne à remplir jusqu'à `x2`. */
export function FillIn({ label, x, x2, y, size = 2.8 }: { label: string; x: number; x2: number; y: number; size?: number }) {
  const width = Math.min(labelWidth(label, size), (x2 - x) * 0.6)
  return (
    <>
      <Label x={x} y={y} size={size} width={width * 1.02}>
        {label}
      </Label>
      <Rule y={y + 0.5} x1={x + width + 1.2} x2={x2} />
    </>
  )
}

interface RuleProps {
  y: number
  x1?: number
  x2?: number
  weight?: number
  tone?: Tone
}

/** Trait horizontal. Par défaut, une ligne d'écriture sur toute la largeur. */
export function Rule({ y, x1 = LEFT, x2 = RIGHT, weight = 0.2, tone = 'line' }: RuleProps) {
  return <line x1={x1} x2={x2} y1={y} y2={y} stroke={useInk()[tone]} stroke-width={weight} />
}

export function Column({ x, y1, y2, weight = 0.2, tone = 'line' }: { x: number; y1: number; y2: number; weight?: number; tone?: Tone }) {
  return <line x1={x} x2={x} y1={y1} y2={y2} stroke={useInk()[tone]} stroke-width={weight} />
}

/** Lignes d'écriture régulières : la première à `from`, la dernière avant ou sur `to`. */
export function Rules({ from, to, step = 6.8, x1, x2 }: { from: number; to: number; step?: number; x1?: number; x2?: number }) {
  return <>{steps(from, to, step).map((y) => <Rule key={y} y={y} x1={x1} x2={x2} />)}</>
}

export function steps(from: number, to: number, step: number): number[] {
  return Array.from({ length: Math.max(0, Math.floor((to - from) / step + 1.001)) }, (_, i) => from + i * step)
}

/** Case à cocher posée sur la ligne `y`. */
export function Checkbox({ x, y, size = 3.4 }: { x: number; y: number; size?: number }) {
  return (
    <rect x={x} y={y - size - 0.5} width={size} height={size} rx={0.6} fill="none" stroke={useInk().full} stroke-width={0.28} />
  )
}

export function Circle({ x, y, r, fill = false }: { x: number; y: number; r: number; fill?: boolean }) {
  const ink = useInk()
  return <circle cx={x} cy={y} r={r} fill={fill ? ink.full : 'none'} stroke={ink.full} stroke-width={0.25} />
}

export function Box({ x, y, width, height, filled = false, radius = 1.2 }: { x: number; y: number; width: number; height: number; filled?: boolean; radius?: number }) {
  const ink = useInk()
  return (
    <rect x={x} y={y} width={width} height={height} rx={radius} fill={filled ? ink.tint : 'none'} stroke={filled ? 'none' : ink.full} stroke-width={0.28} />
  )
}

/** Liste à cocher : les éléments fournis d'abord, puis des lignes vides jusqu'en bas. */
export function Checklist({ items = [], from = BODY + 5, to = BOTTOM, step = 6.6, x1 = LEFT, x2 = RIGHT }: { items?: string[]; from?: number; to?: number; step?: number; x1?: number; x2?: number }) {
  return (
    <>
      {steps(from, to, step).map((y, i) => (
        <g key={y}>
          <Checkbox x={x1} y={y} />
          {items[i] && (
            <Text x={x1 + 5.4} y={y - 1.4} width={x2 - x1 - 5.4}>
              {items[i]}
            </Text>
          )}
          <Rule y={y} x1={x1 + 5} x2={x2} />
        </g>
      ))}
    </>
  )
}

/** Intertitre suivi de lignes d'écriture. */
export function Section({ y, label, lines, step = 6.6, children }: { y: number; label: string; lines: number; step?: number; children?: ComponentChildren }) {
  return (
    <>
      <Label x={LEFT} y={y} width={WIDTH}>
        {label}
      </Label>
      {children}
      {Array.from({ length: lines }, (_, i) => (
        <Rule key={i} y={y + (i + 1) * step} />
      ))}
    </>
  )
}
