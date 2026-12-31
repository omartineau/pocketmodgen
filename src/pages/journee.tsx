import { definePage } from '../page'
import { BOTTOM, Heading, LEFT, Rule, steps, Text } from '../kit'
import { dayName, dayNumber } from '../week'

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']

export default definePage({
  id: 'journee',
  name: 'Journée heure par heure',
  category: 'Planning',
  summary: 'Un seul jour, de 7 h à 20 h.',
  order: 3,
  fields: [
    { key: 'jour', label: 'Jour', kind: 'choice', default: '0', options: DAYS.map((label, i) => ({ value: String(i), label })) },
  ],
  Page({ week, values }) {
    const day = week.days[Number(values.jour)] ?? week.days[0]
    const step = (BOTTOM - 22) / 13
    return (
      <>
        <Heading week={week}>{`${dayName(day)} ${dayNumber(day)}`}</Heading>
        {steps(22, BOTTOM, step).map((y, i) => (
          <g key={i}>
            <Text x={LEFT + 6} y={y - 0.8} size={2.6} font="bold" anchor="end">
              {`${i + 7} h`}
            </Text>
            <Rule y={y} x1={LEFT + 8} />
          </g>
        ))}
      </>
    )
  },
})
