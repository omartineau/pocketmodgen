import { definePage } from '../page'
import { BOTTOM, Checkbox, Heading, Label, LEFT, RIGHT, Rule, Text } from '../kit'

const REVIEWS = ['J+1', 'J+3', 'J+7']

export default definePage({
  id: 'reviser',
  name: 'Questions-réponses',
  category: 'Notes',
  summary: 'Quatre notions à retenir, à relire après 1, 3 et 7 jours.',
  order: 5,
  fields: [{ key: 'titre', label: 'Titre', kind: 'text', default: 'À retenir' }],
  Page({ week, values }) {
    const top = 16
    const height = (BOTTOM - top) / 4
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        {[0, 1, 2, 3].map((i) => {
          const y = top + i * height
          return (
            <g key={i}>
              <Text x={LEFT} y={y + 6.6} size={4.6} font="display">
                ?
              </Text>
              <Rule y={y + 7} x1={LEFT + 5} />
              <Rule y={y + 13.2} x1={LEFT + 5} />
              {REVIEWS.map((label, n) => {
                const x = RIGHT - 34 + n * 12
                return (
                  <g key={label}>
                    <Checkbox x={x} y={y + 18.9} size={2.8} />
                    <Label x={x + 3.8} y={y + 17.8} size={2.3}>
                      {label}
                    </Label>
                  </g>
                )
              })}
              {i < 3 && <Rule y={y + height} weight={0.28} tone="full" />}
            </g>
          )
        })}
      </>
    )
  },
})
