import { definePage } from '../page'
import { BOTTOM, Checkbox, Heading, Label, LEFT, RIGHT, Rule, Text } from '../kit'

const REVIEWS = [1, 3, 7]

export default definePage({
  id: 'reviser',
  name: { fr: 'Questions-réponses', en: 'Questions and answers' },
  category: 'notes',
  summary: { fr: 'Quatre notions à retenir, à relire après 1, 3 et 7 jours.', en: 'Four ideas to remember, reviewed after 1, 3 and 7 days.' },
  order: 5,
  fields: [{ key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', chars: 24, default: { fr: 'À retenir', en: 'To remember' } }],
  Page({ week, values, t }) {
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
              {REVIEWS.map((days, n) => {
                const x = RIGHT - 34 + n * 12
                return (
                  <g key={days}>
                    <Checkbox x={x} y={y + 18.9} size={2.8} />
                    <Label x={x + 3.8} y={y + 17.8} size={2.3} width={7.6}>
                      {t({ fr: 'J+{n}', en: '+{n} d' }, { n: days })}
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
