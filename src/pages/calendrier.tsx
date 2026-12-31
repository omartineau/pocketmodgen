import { definePage } from '../page'
import { Box, Label, LEFT, RIGHT, Rule, Text, WIDTH } from '../kit'
import { dayNumber, monthGrid, monthName, type Week } from '../week'

const INITIALS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

function Month({ year, month, y, week }: { year: number; month: number; y: number; week: Week }) {
  const column = WIDTH / 7
  const row = 5.6
  const grid = monthGrid(year, month)
  const first = grid.flat().find((d) => d !== null)!
  const current = new Set(week.days.map((d) => d.getTime()))
  return (
    <>
      <Text x={LEFT} y={y + 5} size={4.8} font="display">
        {monthName(first)}
      </Text>
      <Text x={RIGHT} y={y + 5} size={2.7} font="bold" anchor="end">
        {first.getUTCFullYear()}
      </Text>
      <Rule y={y + 7} weight={0.55} tone="full" />
      {INITIALS.map((initial, i) => (
        <Label key={i} x={LEFT + column * (i + 0.5)} y={y + 11} size={2.4} anchor="middle">
          {initial}
        </Label>
      ))}
      {grid.map((days, r) => {
        const base = y + 16.4 + r * row
        return (
          <g key={r}>
            {days.some((d) => d && current.has(d.getTime())) && <Box x={LEFT} y={base - 3.9} width={WIDTH} height={5.2} />}
            {days.map(
              (day, i) =>
                day && (
                  <Text key={i} x={LEFT + column * (i + 0.5)} y={base} size={2.9} font={i > 4 ? 'bold' : 'text'} anchor="middle">
                    {dayNumber(day)}
                  </Text>
                ),
            )}
          </g>
        )
      })}
    </>
  )
}

export default definePage({
  id: 'calendrier',
  name: 'Calendrier sur deux mois',
  category: 'Planning',
  summary: 'Le mois en cours et le suivant, la semaine encadrée.',
  order: 6,
  Page({ week }) {
    // Le jeudi donne le mois qui contient la plus grande partie de la semaine.
    const thursday = week.days[3]
    const year = thursday.getUTCFullYear()
    const month = thursday.getUTCMonth()
    return (
      <>
        <Month year={year} month={month} y={7} week={week} />
        <Month year={year} month={month + 1} y={55} week={week} />
      </>
    )
  },
})
