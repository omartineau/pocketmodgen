import { definePage } from '../page'
import { BOTTOM, Checkbox, LEFT, RIGHT, Rule, steps, Text } from '../kit'
import { dayName, dayNumber, monthName } from '../week'

const GROUPS: Record<string, number[]> = {
  'lun-mar': [0, 1],
  'mer-jeu': [2, 3],
  'ven-dim': [4, 5, 6],
  'jeu-ven': [3, 4],
  'sam-dim': [5, 6],
}

export default definePage({
  id: 'jours',
  name: { fr: 'Deux ou trois jours', en: 'Two or three days' },
  category: 'planning',
  summary: { fr: 'De la place pour chaque jour : trois tâches à cocher, puis des lignes.', en: 'Room for each day: three tasks to tick, then lines.' },
  order: 2,
  fields: [
    {
      key: 'jours',
      label: { fr: 'Jours', en: 'Days' },
      kind: 'choice',
      default: 'lun-mar',
      options: [
        { value: 'lun-mar', label: { fr: 'Lundi et mardi', en: 'Monday and Tuesday' } },
        { value: 'mer-jeu', label: { fr: 'Mercredi et jeudi', en: 'Wednesday and Thursday' } },
        { value: 'ven-dim', label: { fr: 'Vendredi, samedi, dimanche', en: 'Friday, Saturday, Sunday' } },
        { value: 'jeu-ven', label: { fr: 'Jeudi et vendredi', en: 'Thursday and Friday' } },
        { value: 'sam-dim', label: { fr: 'Samedi et dimanche', en: 'Saturday and Sunday' } },
      ],
    },
  ],
  Page({ week, values, lang }) {
    const indexes = GROUPS[values.jours] ?? GROUPS['lun-mar']
    const top = 6.5
    const height = (BOTTOM - top + 2) / indexes.length
    // Autant de lignes que possible, espacées d'au moins 6 mm, la dernière en bas du bloc.
    const first = 15
    const last = height - 2
    const step = (last - first) / Math.floor((last - first) / 6)
    return (
      <>
        {indexes.map((index, i) => {
          const day = week.days[index]
          const y = top + i * height
          return (
            <g key={index}>
              <Text x={LEFT} y={y + 6} size={5.2} font="display" width={RIGHT - LEFT - 16} fit>
                {`${dayName(day, lang)} ${dayNumber(day)}`}
              </Text>
              <Text x={RIGHT} y={y + 6} size={2.6} anchor="end" width={15} fit>
                {monthName(day, lang)}
              </Text>
              <Rule y={y + 8.2} weight={0.55} tone="full" />
              {steps(y + first, y + last, step).map((line, n) => (
                <g key={n}>
                  {n < 3 && <Checkbox x={LEFT} y={line} />}
                  <Rule y={line} x1={n < 3 ? LEFT + 5 : LEFT} />
                </g>
              ))}
            </g>
          )
        })}
      </>
    )
  },
})
