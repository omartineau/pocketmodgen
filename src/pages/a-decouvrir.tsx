import { definePage } from '../page'
import { BOTTOM, Checklist, Heading, Label, LEFT, Rule } from '../kit'

const SECTIONS = ['Lire', 'Voir', 'Écouter']

export default definePage({
  id: 'a-decouvrir',
  name: 'À lire, voir, écouter',
  category: 'Quotidien',
  summary: 'Les recommandations à ne pas perdre.',
  order: 4,
  Page({ week }) {
    const top = 16
    const height = (BOTTOM - top) / SECTIONS.length
    return (
      <>
        <Heading week={week}>À découvrir</Heading>
        {SECTIONS.map((label, i) => {
          const y = top + i * height
          return (
            <g key={label}>
              <Label x={LEFT} y={y + 5} size={2.9}>
                {label}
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
