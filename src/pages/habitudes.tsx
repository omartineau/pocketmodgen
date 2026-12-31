import { definePage, toList } from '../page'
import { BOTTOM, Circle, Heading, Label, LEFT, RIGHT, Rule, Text } from '../kit'
import { dayInitial } from '../week'

const ROWS = 9

export default definePage({
  id: 'habitudes',
  name: 'Suivi d’habitudes',
  category: 'Suivi',
  summary: 'Jusqu’à neuf habitudes, une pastille à noircir par jour.',
  order: 1,
  fields: [
    {
      key: 'habitudes',
      label: 'Habitudes (une par ligne)',
      kind: 'list',
      max: ROWS,
      placeholder: 'Bouger 30 min\nLire 10 pages\nAu lit avant 23 h',
    },
  ],
  Page({ week, values }) {
    const habits = toList(values.habitudes)
    const start = RIGHT - 7 * 5
    const step = (BOTTOM - 21) / ROWS
    return (
      <>
        <Heading week={week}>Habitudes</Heading>
        {week.days.map((day, i) => (
          <Label key={i} x={start + 2.5 + i * 5} y={19.8} size={2.5} anchor="middle">
            {dayInitial(day)}
          </Label>
        ))}
        {Array.from({ length: ROWS }, (_, row) => {
          const y = 21 + (row + 1) * step
          return (
            <g key={row}>
              {habits[row] && (
                <Text x={LEFT} y={y - 2.6} size={2.7} width={start - LEFT - 1}>
                  {habits[row]}
                </Text>
              )}
              {week.days.map((_, i) => (
                <Circle key={i} x={start + 2.5 + i * 5} y={y - 3.6} r={1.9} />
              ))}
              <Rule y={y} />
            </g>
          )
        })}
      </>
    )
  },
})
