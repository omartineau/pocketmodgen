import { memo } from 'preact/compat'
import type { Slot } from './booklet'
import { findPage } from './catalog'
import { useLang, useT } from './i18n'
import { PAGE, PLACEMENTS, placementTransform, SHEET } from './imposition'
import { InkContext, inkTones, type InkId } from './ink'
import { resolveValues } from './page'
import type { Week } from './week'

interface PageProps {
  slot: Slot
  week: Week
  ink: InkId
}

/** Contenu d'une page, sans cadre ni fond : utilisable à l'écran comme sur la feuille. */
function PageContent({ slot, week, ink }: PageProps) {
  const lang = useLang()
  const t = useT()
  const page = findPage(slot.page)
  if (!page) return null
  return (
    <InkContext.Provider value={inkTones(ink)}>
      <page.Page week={week} values={resolveValues(page, slot.values, t)} lang={lang} t={t} />
    </InkContext.Provider>
  )
}

/** Une page seule, pour les aperçus. */
export const PagePreview = memo((props: PageProps) => (
  <svg class="page-preview" viewBox={`0 0 ${PAGE.width} ${PAGE.height}`} aria-hidden="true">
    <PageContent {...props} />
  </svg>
))

/** La feuille A4 complète, telle qu'elle sort de l'imprimante. */
export const Sheet = memo(({ slots, week, ink, marks, id }: { slots: Slot[]; week: Week; ink: InkId; marks: boolean; id?: string }) => (
  <svg id={id} class="sheet" viewBox={`0 0 ${SHEET.width} ${SHEET.height}`} role="img" aria-label={useT()({ fr: 'Feuille A4 avec les huit pages en place', en: 'A4 sheet with all eight pages in place' })}>
    {PLACEMENTS.map((placement) => (
      <g key={placement.page} transform={placementTransform(placement)}>
        <PageContent slot={slots[placement.page - 1]} week={week} ink={ink} />
      </g>
    ))}
    {marks && <Marks color={inkTones(ink).line} />}
  </svg>
))

/** Petits repères aux plis, et trait de coupe entre les quatre pages du milieu. */
function Marks({ color }: { color: string }) {
  const middle = SHEET.height / 2
  const tick = 2
  const folds = [1, 2, 3].map((i) => i * PAGE.width)
  return (
    <g stroke={color} stroke-width={0.25}>
      {folds.map((x) => (
        <g key={x}>
          <line x1={x} x2={x} y1={0} y2={6.5} />
          <line x1={x} x2={x} y1={middle - tick} y2={middle + tick} />
          <line x1={x} x2={x} y1={SHEET.height - 6.5} y2={SHEET.height} />
        </g>
      ))}
      <line x1={0} x2={6.5} y1={middle} y2={middle} />
      <line x1={SHEET.width - 6.5} x2={SHEET.width} y1={middle} y2={middle} />
      <line x1={folds[0]} x2={folds[2]} y1={middle} y2={middle} stroke-dasharray="2 1.4" />
    </g>
  )
}
