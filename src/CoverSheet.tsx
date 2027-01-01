/**
 * La fiche « couverture » : un patron à taille réelle et son pas à pas, sur une page A4 en hauteur.
 * Comme les pages du livret, elle n'utilise que des attributs SVG : l'aperçu et le PDF sont identiques.
 */
import type { ComponentChildren } from 'preact'
import { FONTS } from './fonts'
import { isSource, LangContext, translate, useLang, type Lang, type Localized } from './i18n'
import { PAGE } from './imposition'
import { InkContext, inkTones, type InkId } from './ink'
import { Paragraph, Text } from './kit'
import { PageContent } from './Sheet'
import { SITE_URL } from './site'
import type { Week } from './week'

const A4 = { width: 210, height: 297 }
/** Un peu plus grande que le livret plié ; le dos laisse la place de ses huit épaisseurs de papier. */
const BOARD = { width: 77, height: 109 }
const SPINE = 4
const COVER_WIDTH = 2 * BOARD.width + SPINE
/** Largeur et profondeur des encoches : le cordon s'y cale, juste au bord du livret. */
const NOTCH = 2
const RADIUS = 5

const GREEN = '#14594a'
const GREY = '#6b7a73'
const CORD = '#c2571a'
const PLASTIC = '#3c6f86'
const GLUE = '#6fb3d6'

/** La fiche est en français ou en anglais ; les autres langues reçoivent l'anglais. */
const sheetLang = (lang: Lang): Lang => (isSource(lang) ? lang : 'en')

const NEEDS: Localized[] = [
  {
    fr: 'Une pochette plastique A4 fine et souple (pochette coin), de 0,12 à 0,20 mm, soit 120 à 200 microns : c’est souvent écrit sur le paquet. Plus épaisse, elle se plie mal.',
    en: 'A thin, flexible A4 plastic folder (the L-shaped kind), 0.12 to 0.20 mm, or 120 to 200 microns: the pack often says so. Thicker ones are hard to fold.',
  },
  { fr: '40 cm de cordon fin, 1 mm environ.', en: '40 cm of thin cord, about 1 mm.' },
  { fr: 'Une goutte de colle.', en: 'A drop of glue.' },
  {
    fr: 'Un cutter, une règle et une pointe arrondie : aiguille à tricoter, trombone.',
    en: 'A craft knife, a ruler and a rounded point: knitting needle, paper clip.',
  },
]

const STEPS: { title: Localized; text: Localized }[] = [
  {
    title: { fr: 'Fixe une face de la pochette sur ce patron', en: 'Tape one side of the folder onto this template' },
    text: { fr: 'avec du ruban adhésif, loin de ses bords soudés.', en: 'keeping clear of its sealed edges.' },
  },
  {
    title: { fr: 'Marque les deux plis', en: 'Score the two folds' },
    text: { fr: 'avec la pointe arrondie, le long de la règle, sans couper.', en: 'with the rounded point, along the ruler, without cutting.' },
  },
  {
    title: { fr: 'Coupe le contour', en: 'Cut the outline' },
    text: { fr: 'puis les deux petites encoches, en haut et en bas.', en: 'then the two small notches, top and bottom.' },
  },
  {
    title: { fr: 'Plie à l’opposé des traits marqués', en: 'Fold away from the scored lines' },
    text: { fr: 'et écrase les deux plis avec le dos d’une cuillère.', en: 'and flatten both folds with the back of a spoon.' },
  },
  {
    title: { fr: 'Ouvre le livret entre les pages 4 et 5', en: 'Open the booklet between pages 4 and 5' },
    text: { fr: 'et pose-le dans la couverture.', en: 'and lay it inside the cover.' },
  },
  {
    title: { fr: 'Passe le cordon dans ce pli', en: 'Run the cord along that fold' },
    text: { fr: 'et autour du dos. Les encoches le tiennent en place.', en: 'and around the spine. The notches keep it in place.' },
  },
  {
    title: { fr: 'Fais un nœud plat, sans trop serrer', en: 'Tie a flat reef knot, not too tight' },
    text: {
      fr: 'contre l’encoche du haut, une goutte de colle au milieu.',
      en: 'against the top notch, with a drop of glue in the middle.',
    },
  },
]

export function CoverSheet({ week }: { week: Week }) {
  const lang = sheetLang(useLang())
  const t = (text: Localized) => translate(lang, text)
  return (
    <LangContext.Provider value={lang}>
      <InkContext.Provider value={inkTones('noir')}>
        <svg class="cover-page" viewBox={`0 0 ${A4.width} ${A4.height}`} aria-hidden="true">
          <Text x={15} y={21} size={9.4} font="display" width={180} fit>
            {t({ fr: 'Une couverture pour ton livret', en: 'A cover for your booklet' })}
          </Text>
          <Text x={15} y={28} size={3.7} width={180} fit>
            {t({
              fr: 'À imprimer à 100 %, sans « ajuster à la page ». Trait plein : couper. Pointillés : plier.',
              en: 'Print at 100%, without “fit to page”. Solid line: cut. Dashed line: fold.',
            })}
          </Text>
          <g transform={`translate(${(A4.width - COVER_WIDTH) / 2} 35)`}>
            <Pattern t={t} />
          </g>
          <path d="M15 153H65M15 151V155M65 151V155" fill="none" stroke="#000000" stroke-width={0.3} />
          <Text x={69} y={154.3} size={3.5}>
            {t({ fr: 'Ce trait doit mesurer 50 mm.', en: 'This line must measure 50 mm.' })}
          </Text>

          {STEPS.map(({ title, text }, i) => (
            <g key={i}>
              <Number x={15} y={170 + i * 16}>
                {i + 1}
              </Number>
              <Text x={24} y={168.6 + i * 16} size={4} font="bold" width={96} fit>
                {t(title)}
              </Text>
              <Paragraph x={24} y={173.6 + i * 16} size={3.6} width={96} maxLines={2} leading={4.6}>
                {t(text)}
              </Paragraph>
            </g>
          ))}

          <Text x={125} y={169} size={4.6} font="display">
            {t({ fr: 'Il te faut', en: 'You need' })}
          </Text>
          {NEEDS.map((need, i) => (
            <g key={i}>
              <circle cx={126} cy={[174.6, 196.6, 203.6, 210.6][i]} r={0.7} fill={GREEN} />
              <Paragraph x={129} y={[176, 198, 205, 212][i]} size={3.4} width={66} maxLines={5} leading={4.4}>
                {t(need)}
              </Paragraph>
            </g>
          ))}

          <svg x={125} y={222} width={54} height={41} viewBox={DRAWING_BOX}>
            <CoverDrawing week={week} ink="noir" />
          </svg>
          <g transform="translate(152 274)">
            <Knot />
          </g>

          <Text x={15} y={287} size={3.4} font="bold">
            {new URL(SITE_URL).host}
          </Text>
        </svg>
      </InkContext.Provider>
    </LangContext.Provider>
  )
}

function Number({ x, y, children }: { x: number; y: number; children: number }) {
  return (
    <text x={x} y={y} font-size={6.4} font-family={FONTS.display.family} fill={GREEN}>
      {children}
    </text>
  )
}

/** La couverture à plat, vue de l'extérieur. */
function Pattern({ t }: { t: (text: Localized) => string }) {
  const { width: w, height: h } = BOARD
  const middle = COVER_WIDTH / 2
  const n = NOTCH / 2
  const corner = (x: number, y: number) => `A${RADIUS} ${RADIUS} 0 0 1 ${x} ${y}`
  const outline = [
    `M${RADIUS} 0H${middle - n}V${n}A${n} ${n} 0 0 0 ${middle + n} ${n}V0H${COVER_WIDTH - RADIUS}`,
    `${corner(COVER_WIDTH, RADIUS)}V${h - RADIUS}${corner(COVER_WIDTH - RADIUS, h)}`,
    `H${middle + n}V${h - n}A${n} ${n} 0 0 0 ${middle - n} ${h - n}V${h}H${RADIUS}`,
    `${corner(0, h - RADIUS)}V${RADIUS}${corner(RADIUS, 0)}Z`,
  ].join('')
  const caption = (x: number, y: number, text: Localized) => (
    <text x={x} y={y} font-size={3.9} font-family={FONTS.text.family} fill={GREY}>
      {t(text)}
    </text>
  )
  return (
    <>
      <path d={outline} fill="none" stroke="#000000" stroke-width={0.3} />
      <path d={`M${w} 0V${h}M${w + SPINE} 0V${h}`} fill="none" stroke="#000000" stroke-width={0.3} stroke-dasharray="3 2" />
      {caption(32, 56, { fr: 'Arrière', en: 'Back' })}
      {caption(114, 56, { fr: 'Avant', en: 'Front' })}
      {caption(91, 14, { fr: 'Encoche de 2 × 2 mm', en: '2 × 2 mm notch' })}
      <path d={`M90 12.8L${middle + 0.9} ${NOTCH + 0.5}`} fill="none" stroke={GREY} stroke-width={0.25} />
    </>
  )
}

/** Inclinaison du regard, et ouverture de chaque côté du dos. */
const TILT = (24 * Math.PI) / 180
const OPEN = (20 * Math.PI) / 180
export const DRAWING_BOX = '-77 -102 154 116'

/** Pose un dessin à plat sur un plan vertical qui part de (x, y, z) et tourne de `angle` vers le regard. */
function Plane({ x, y, z, angle = 0, children }: { x: number; y: number; z: number; angle?: number; children: ComponentChildren }) {
  const matrix = [Math.cos(angle), Math.sin(angle) * Math.sin(TILT), 0, Math.cos(TILT), x, z * Math.sin(TILT) - y * Math.cos(TILT)]
  return <g transform={`matrix(${matrix.map((value) => value.toFixed(4)).join(' ')})`}>{children}</g>
}

/** La couverture ouverte sur la première page du livret, en train d'être remplie. */
export function CoverDrawing({ week, ink, light = false }: { week: Week; ink: InkId; light?: boolean }) {
  const { width: w, height: h } = BOARD
  const plastic = light
    ? { fill: '#d8f3ff', 'fill-opacity': 0.2, stroke: '#f2fcff', 'stroke-width': 0.7 }
    : { fill: '#e6f3fa', stroke: PLASTIC, 'stroke-width': 0.7 }
  const board = <rect width={w} height={h} rx={RADIUS} {...plastic} />
  return (
    <>
      <Plane x={SPINE / 2} y={h} z={0} angle={OPEN}>
        {board}
      </Plane>
      <Plane x={-SPINE / 2} y={h} z={0}>
        <rect width={SPINE} height={h} {...plastic} />
        <path d={`M${SPINE / 2} ${NOTCH}V${h - NOTCH}`} fill="none" stroke={light ? '#ffd24a' : CORD} stroke-width={1.5} />
      </Plane>
      {[2, 1.5, 1, 0.5].map((depth) => (
        <Plane key={depth} x={SPINE / 2 + 0.5 + depth} y={h - 2} z={0.6 + depth * 0.34} angle={OPEN}>
          <rect width={PAGE.width} height={PAGE.height} fill="#dfe7e3" stroke="#9fb8af" stroke-width={0.25} />
        </Plane>
      ))}
      <Plane x={SPINE / 2 + 0.5} y={h - 2} z={2.6} angle={OPEN}>
        <rect width={PAGE.width} height={PAGE.height} fill="#ffffff" stroke="#9fb8af" stroke-width={0.25} />
        <PageContent slot={{ page: 'couverture', values: {} }} week={week} ink={ink} />
        <path
          d="M8 91.5c1.5-4 3-4 2.6-.6s2.6-3 3.6-1 1.6 1.4 3-.6 2 2.4 3.6.4 2.4-3.4 3 .4 2.4-2.6 4-.4 2 1 3.4-.6"
          fill="none"
          stroke="#2450b8"
          stroke-width={0.7}
          stroke-linecap="round"
        />
        <g transform="translate(36 90) rotate(-38)">
          <path d="M0 0L5 -2H44V2H5Z" fill="#ffd24a" stroke="#8a6a00" stroke-width={0.3} />
          <path d="M0 0L5 -2V2Z" fill="#17211d" />
        </g>
      </Plane>
      <Plane x={-SPINE / 2 - w * Math.cos(OPEN)} y={h} z={w * Math.sin(OPEN)} angle={-OPEN}>
        {board}
      </Plane>
    </>
  )
}

/** Un nœud plat desserré : deux boucles, chacune passée dans l'autre, et la goutte de colle au milieu. */
function Knot() {
  const strand = (d: string, color: string) => (
    <>
      <path d={d} fill="none" stroke="#ffffff" stroke-width={2.4} />
      <path d={d} fill="none" stroke={color} stroke-width={1.7} />
    </>
  )
  // La boucle orange vient de gauche, la verte de droite. Au milieu, la verte repasse devant.
  return (
    <>
      {strand('M17 -2.6H5C-1 -2.6 1 -6.3 -5 -6.3A6.3 6.3 0 0 0 -5 6.3C1 6.3 -1 2.6 5 2.6H27', GREEN)}
      {strand('M-17 -2.6H-5C1 -2.6 -1 -6.3 5 -6.3A6.3 6.3 0 0 1 5 6.3C-1 6.3 1 2.6 -5 2.6H-27', CORD)}
      {strand('M2.23 -2.98C0.17 -3.7 -0.17 -5.2 -2.23 -5.92', GREEN)}
      {strand('M2.23 2.98C0.17 3.7 -0.17 5.2 -2.23 5.92', GREEN)}
      <path d="M0 -2.1C1 -0.8 1.5 -0.1 1.5 0.6A1.5 1.5 0 0 1 -1.5 0.6C-1.5 -0.1 -1 -0.8 0 -2.1Z" fill={GLUE} />
    </>
  )
}
