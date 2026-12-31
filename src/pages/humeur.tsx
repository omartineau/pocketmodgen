import { definePage } from '../page'
import { BOTTOM, Column, Heading, Label, LEFT, RIGHT, Rule, Section } from '../kit'
import { dayInitial } from '../week'

const LEVELS = ['Au top', 'Bien', 'Moyen', 'Bas', 'À plat']

export default definePage({
  id: 'humeur',
  name: 'Énergie et humeur',
  category: 'Suivi',
  summary: 'Une courbe à tracer jour après jour, puis ce qui l’explique.',
  order: 2,
  Page({ week }) {
    const left = LEFT + 11
    const top = 21
    const bottom = 57
    const column = (RIGHT - left) / 7
    const row = (bottom - top) / 4
    return (
      <>
        <Heading week={week}>Énergie et humeur</Heading>
        {LEVELS.map((level, i) => (
          <g key={level}>
            <Label x={LEFT} y={top + i * row + 0.9} size={2.4}>
              {level}
            </Label>
            <Rule y={top + i * row} x1={left} />
          </g>
        ))}
        {week.days.map((day, i) => {
          const x = left + column * (i + 0.5)
          return (
            <g key={i}>
              <Column x={x} y1={top} y2={bottom} />
              <Label x={x} y={bottom + 4.2} anchor="middle">
                {dayInitial(day)}
              </Label>
            </g>
          )
        })}
        <Section y={68.5} label="Ce qui m’a donné de l’énergie" lines={2} step={6.2} />
        <Section y={86} label="Ce qui m’en a pris" lines={2} step={(BOTTOM - 86) / 2} />
      </>
    )
  },
})
