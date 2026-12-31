import { definePage } from '../page'
import { BOTTOM, Heading, LEFT, Rule, steps, Text } from '../kit'
import { dayName, dayNumber } from '../week'

const DAYS = [
  { fr: 'Lundi', en: 'Monday' },
  { fr: 'Mardi', en: 'Tuesday' },
  { fr: 'Mercredi', en: 'Wednesday' },
  { fr: 'Jeudi', en: 'Thursday' },
  { fr: 'Vendredi', en: 'Friday' },
  { fr: 'Samedi', en: 'Saturday' },
  { fr: 'Dimanche', en: 'Sunday' },
]

export default definePage({
  id: 'journee',
  name: { fr: 'Journée heure par heure', en: 'Day by the hour' },
  category: 'planning',
  summary: { fr: 'Un seul jour, de 7 h à 20 h.', en: 'A single day, from 7:00 to 20:00.' },
  order: 3,
  fields: [
    { key: 'jour', label: { fr: 'Jour', en: 'Day' }, kind: 'choice', default: '0', options: DAYS.map((label, i) => ({ value: String(i), label })) },
  ],
  Page({ week, values, t, lang }) {
    const day = week.days[Number(values.jour)] ?? week.days[0]
    const step = (BOTTOM - 22) / 13
    return (
      <>
        <Heading week={week}>{`${dayName(day, lang)} ${dayNumber(day)}`}</Heading>
        {steps(22, BOTTOM, step).map((y, i) => (
          <g key={i}>
            <Text x={LEFT + 8} y={y - 0.8} size={2.6} font="bold" anchor="end">
              {t({ fr: '{h} h', en: '{h}:00' }, { h: i + 7 })}
            </Text>
            <Rule y={y} x1={LEFT + 10} />
          </g>
        ))}
      </>
    )
  },
})
