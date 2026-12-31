import { definePage, toList } from '../page'
import { BOTTOM, Checkbox, Heading, Label, LEFT, Paragraph, RIGHT, Rule, Text } from '../kit'

export default definePage({
  id: 'objectifs',
  name: '3 objectifs',
  category: 'Objectifs',
  summary: 'Trois résultats à atteindre, chacun avec son premier pas.',
  order: 1,
  fields: [
    { key: 'titre', label: 'Titre', kind: 'text', default: 'Mes 3 objectifs' },
    { key: 'objectifs', label: 'Objectifs (un par ligne)', kind: 'list', max: 3, placeholder: 'Laisse vide pour les écrire à la main' },
  ],
  Page({ week, values }) {
    const goals = toList(values.objectifs)
    const x = LEFT + 11
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        {[0, 1, 2].map((i) => {
          const y = 17 + i * 27.6
          return (
            <g key={i}>
              <Text x={LEFT} y={y + 10.2} size={11.5} font="display">
                {i + 1}
              </Text>
              {goals[i] && (
                <Paragraph x={x} y={y + 5.6} size={3.2} font="bold" leading={6.6} width={RIGHT - x} maxLines={2}>
                  {goals[i]}
                </Paragraph>
              )}
              <Rule y={y + 7} x1={x} />
              <Rule y={y + 13.6} x1={x} />
              <Label x={x} y={y + 18.4} size={2.6}>
                Premier pas
              </Label>
              <Checkbox x={LEFT + 1} y={y + 24.6} size={4} />
              <Rule y={y + 24.6} x1={x} />
              {i < 2 && y + 27 < BOTTOM && <Rule y={y + 27.4} weight={0.28} tone="full" />}
            </g>
          )
        })}
      </>
    )
  },
})
