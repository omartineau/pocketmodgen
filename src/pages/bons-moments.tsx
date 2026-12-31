import { definePage } from '../page'
import { BOTTOM, Heading, Label, LEFT, Rule } from '../kit'
import { dayName } from '../week'

export default definePage({
  id: 'bons-moments',
  name: 'Un bon moment par jour',
  category: 'Bilan',
  summary: 'Deux lignes chaque soir pour garder une trace de ce qui a fait du bien.',
  order: 2,
  Page({ week }) {
    const step = (BOTTOM - 16) / 7
    return (
      <>
        <Heading week={week}>Un bon moment par jour</Heading>
        {week.days.map((day, i) => {
          const y = 16 + i * step
          return (
            <g key={i}>
              <Label x={LEFT} y={y + 5}>
                {dayName(day)}
              </Label>
              <Rule y={y + 5.6} x1={LEFT + 15} />
              <Rule y={y + step} />
            </g>
          )
        })}
      </>
    )
  },
})
