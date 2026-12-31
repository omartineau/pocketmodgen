import { definePage, toList } from '../page'
import { BOTTOM, Checkbox, Heading, Label, LEFT, Paragraph, RIGHT, Rule, Text } from '../kit'

export default definePage({
  id: 'objectifs',
  name: { fr: '3 objectifs', en: '3 goals' },
  category: 'goals',
  summary: { fr: 'Trois résultats à atteindre, chacun avec son premier pas.', en: 'Three results to reach, each with a first step.' },
  order: 1,
  fields: [
    { key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', chars: 24, default: { fr: 'Mes 3 objectifs', en: 'My 3 goals' } },
    { key: 'objectifs', label: { fr: 'Objectifs (un par ligne)', en: 'Goals (one per line)' }, kind: 'list', chars: 52, max: 3, placeholder: { fr: 'Laisse vide pour les écrire à la main', en: 'Leave empty to write them by hand' } },
  ],
  Page({ week, values, t }) {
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
                {t({ fr: 'Premier pas', en: 'First step' })}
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
