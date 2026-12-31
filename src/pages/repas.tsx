import { definePage } from '../page'
import { BOTTOM, Column, Heading, Label, LEFT, RIGHT, Rule } from '../kit'
import { dayName } from '../week'

export default definePage({
  id: 'repas',
  name: 'Menus de la semaine',
  category: 'Quotidien',
  summary: 'Midi et soir, du lundi au dimanche.',
  order: 1,
  Page({ week }) {
    const left = LEFT + 9
    const middle = (left + RIGHT) / 2
    const step = (BOTTOM - 21) / 7
    return (
      <>
        <Heading week={week}>Menus</Heading>
        <Label x={left + 1.5} y={19.8}>
          Midi
        </Label>
        <Label x={middle + 1.5} y={19.8}>
          Soir
        </Label>
        {week.days.map((day, i) => (
          <g key={i}>
            <Label x={LEFT} y={21 + i * step + 5}>
              {dayName(day).slice(0, 3)}
            </Label>
            <Rule y={21 + (i + 1) * step} />
          </g>
        ))}
        <Column x={left} y1={17} y2={BOTTOM} />
        <Column x={middle} y1={17} y2={BOTTOM} />
      </>
    )
  },
})
