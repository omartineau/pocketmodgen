import { definePage } from '../page'
import { BOTTOM, Box, Heading, LEFT, RIGHT, Rule, Text } from '../kit'
import { dayName, dayNumber } from '../week'

export default definePage({
  id: 'semaine',
  name: 'Semaine sur une page',
  category: 'Planning',
  summary: 'Les sept jours d’un coup d’œil, deux lignes par jour.',
  order: 1,
  Page({ week }) {
    const top = 17
    const height = (BOTTOM - top) / 7
    const x = LEFT + 14
    return (
      <>
        <Heading week={week}>Ma semaine</Heading>
        {week.days.map((day, i) => {
          const y = top + i * height
          return (
            <g key={i}>
              {i > 4 && <Box x={LEFT} y={y + 0.5} width={12} height={height - 1} filled />}
              <Text x={LEFT + 1} y={y + 4.2} size={2.4} font="bold">
                {dayName(day).slice(0, 3)}
              </Text>
              <Text x={LEFT + 1} y={y + 9.6} size={5.6} font="display">
                {dayNumber(day)}
              </Text>
              <Rule y={y + height / 2 + 0.3} x1={x} />
              <Rule y={y + height} x1={i < 6 ? LEFT : x} x2={RIGHT} weight={i < 6 ? 0.28 : 0.2} tone={i < 6 ? 'full' : 'line'} />
            </g>
          )
        })}
      </>
    )
  },
})
