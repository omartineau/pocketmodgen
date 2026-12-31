import { definePage } from '../page'
import { BOTTOM, Checklist, Heading, Label, LEFT, Rule, WIDTH } from '../kit'

const SECTIONS = [
  { fr: 'Lire', en: 'Read' },
  { fr: 'Voir', en: 'Watch' },
  { fr: 'Écouter', en: 'Listen' },
]

export default definePage({
  id: 'a-decouvrir',
  name: { fr: 'À lire, voir, écouter', en: 'Read, watch, listen' },
  category: 'daily',
  summary: { fr: 'Les recommandations à ne pas perdre.', en: 'Recommendations worth keeping.' },
  order: 4,
  Page({ week, t }) {
    const top = 16
    const height = (BOTTOM - top) / SECTIONS.length
    return (
      <>
        <Heading week={week}>{t({ fr: 'À découvrir', en: 'To discover' })}</Heading>
        {SECTIONS.map((label, i) => {
          const y = top + i * height
          return (
            <g key={i}>
              <Label x={LEFT} y={y + 5} size={2.9} width={WIDTH}>
                {t(label)}
              </Label>
              <Checklist from={y + 12} to={y + height - 1} step={6.4} />
              {i < SECTIONS.length - 1 && <Rule y={y + height} weight={0.28} tone="full" />}
            </g>
          )
        })}
      </>
    )
  },
})
