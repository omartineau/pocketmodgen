import { definePage } from '../page'
import { BOTTOM, Circle, LEFT, Paragraph, Rule, Text, WIDTH } from '../kit'
import { dayInitial, dayNumber, weekRange } from '../week'

export default definePage({
  id: 'couverture',
  name: 'Couverture semaine',
  category: 'Couvertures',
  summary: 'Le numéro de la semaine en grand, ses dates et ton intention.',
  order: 1,
  fields: [
    { key: 'intention', label: 'Intention de la semaine', kind: 'text', placeholder: 'Laisse vide pour l’écrire à la main' },
    { key: 'nom', label: 'Nom', kind: 'text', placeholder: 'Facultatif' },
  ],
  Page({ week, values }) {
    const cell = WIDTH / 7
    return (
      <>
        <Text x={LEFT} y={14} size={6} font="display">
          Semaine
        </Text>
        <Text x={LEFT - 2} y={51} size={48} font="display">
          {week.number}
        </Text>
        <Text x={LEFT} y={59.5} size={3.3} font="bold" width={WIDTH}>
          {weekRange(week)}
        </Text>
        <Rule y={64} weight={0.55} tone="full" />
        {week.days.map((day, i) => {
          const x = LEFT + cell * (i + 0.5)
          return (
            <g key={i}>
              <Text x={x} y={68.8} size={2.4} anchor="middle">
                {dayInitial(day)}
              </Text>
              <Circle x={x} y={73.6} r={3.1} />
              <Text x={x} y={74.6} size={2.9} font="bold" anchor="middle">
                {dayNumber(day)}
              </Text>
            </g>
          )
        })}
        {values.intention ? (
          <Paragraph x={LEFT} y={85} size={3.8} font="bold" width={WIDTH} maxLines={2}>
            {values.intention}
          </Paragraph>
        ) : (
          <>
            <Text x={LEFT} y={84} size={2.9} font="bold">
              Cette semaine, je veux…
            </Text>
            <Rule y={91} />
          </>
        )}
        {values.nom ? (
          <Text x={LEFT} y={BOTTOM} size={2.9} width={WIDTH}>
            {values.nom}
          </Text>
        ) : (
          !values.intention && <Rule y={98} />
        )}
      </>
    )
  },
})
