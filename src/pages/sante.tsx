import { definePage } from '../page'
import { BOTTOM, Circle, Heading, Label, LEFT, RIGHT, Rule, Text } from '../kit'
import { dayName } from '../week'

export default definePage({
  id: 'sante',
  name: 'Sommeil, eau, mouvement',
  category: 'Suivi',
  summary: 'Heures de sommeil, verres d’eau et minutes d’activité, jour par jour.',
  order: 3,
  Page({ week }) {
    const step = (BOTTOM - 21) / 7
    const water = LEFT + 24
    return (
      <>
        <Heading week={week}>Prendre soin de moi</Heading>
        <Label x={LEFT + 10} y={19.8} size={2.4}>
          Sommeil
        </Label>
        <Label x={water} y={19.8} size={2.4}>
          Verres d’eau
        </Label>
        <Label x={RIGHT} y={19.8} size={2.4} anchor="end">
          Activité
        </Label>
        {week.days.map((day, i) => {
          const y = 21 + (i + 1) * step
          const base = y - 3.4
          return (
            <g key={i}>
              <Label x={LEFT} y={base}>
                {dayName(day).slice(0, 3)}
              </Label>
              <Text x={LEFT + 20} y={base} size={2.5} anchor="end">
                h
              </Text>
              {Array.from({ length: 8 }, (_, n) => (
                <Circle key={n} x={water + 1.4 + (n % 4) * 4.2} y={base - 2.9 + Math.floor(n / 4) * 4.2} r={1.5} />
              ))}
              <Text x={RIGHT} y={base} size={2.5} anchor="end">
                min
              </Text>
              <Rule y={y} weight={0.28} tone="full" />
            </g>
          )
        })}
      </>
    )
  },
})
