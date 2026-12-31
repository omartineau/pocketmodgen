import { definePage } from '../page'
import { BOTTOM, Circle, Heading, Label, LEFT, RIGHT, Rule } from '../kit'

export default definePage({
  id: 'concentration',
  name: 'Blocs de concentration',
  category: 'Suivi',
  summary: 'Une pastille par bloc de 25 minutes, tâche par tâche.',
  order: 5,
  Page({ week }) {
    const rows = 7
    const step = (BOTTOM - 21) / rows
    return (
      <>
        <Heading week={week}>Concentration</Heading>
        <Label x={LEFT} y={19.8} size={2.4}>
          Tâche
        </Label>
        <Label x={RIGHT} y={19.8} size={2.4} anchor="end">
          1 rond = 25 min
        </Label>
        {Array.from({ length: rows }, (_, i) => {
          const y = 21 + (i + 1) * step
          return (
            <g key={i}>
              <Rule y={y - 4.6} />
              {Array.from({ length: 12 }, (_, n) => (
                <Circle key={n} x={RIGHT - 1.6 - (11 - n) * 4.2} y={y - 1.9} r={1.4} />
              ))}
            </g>
          )
        })}
      </>
    )
  },
})
