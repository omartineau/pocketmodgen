import { definePage } from '../page'
import { BOTTOM, Circle, Label, LEFT, Paragraph, Rule, Text, WIDTH } from '../kit'
import { dayInitial, dayNumber, weekRange } from '../week'

export default definePage({
  id: 'couverture',
  name: { fr: 'Couverture semaine', en: 'Weekly cover' },
  category: 'covers',
  summary: { fr: 'Le numéro de la semaine en grand, ses dates et ton intention.', en: 'A big week number, the dates and your intention.' },
  order: 1,
  fields: [
    { key: 'intention', label: { fr: 'Intention de la semaine', en: 'Intention for the week' }, kind: 'text', chars: 54, placeholder: { fr: 'Laisse vide pour l’écrire à la main', en: 'Leave empty to write it by hand' } },
    { key: 'nom', label: { fr: 'Nom', en: 'Name' }, kind: 'text', chars: 40, placeholder: { fr: 'Facultatif', en: 'Optional' } },
  ],
  Page({ week, values, t, lang }) {
    const cell = WIDTH / 7
    return (
      <>
        <Text x={LEFT} y={14} size={6} font="display" width={WIDTH} fit>
          {t({ fr: 'Semaine', en: 'Week' })}
        </Text>
        <Text x={LEFT - 2} y={51} size={48} font="display">
          {week.number}
        </Text>
        <Label x={LEFT} y={59.5} size={3.3} width={WIDTH}>
          {weekRange(week, lang)}
        </Label>
        <Rule y={64} weight={0.55} tone="full" />
        {week.days.map((day, i) => {
          const x = LEFT + cell * (i + 0.5)
          return (
            <g key={i}>
              <Text x={x} y={68.8} size={2.4} anchor="middle">
                {dayInitial(day, lang)}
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
            <Label x={LEFT} y={84} size={2.9} width={WIDTH}>
              {t({ fr: 'Cette semaine, je veux…', en: 'This week, I want to…' })}
            </Label>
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
