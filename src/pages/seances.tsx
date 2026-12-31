import { definePage, toList } from '../page'
import { BOTTOM, Circle, Heading, Label, LEFT, RIGHT, Rule, Text } from '../kit'

export default definePage({
  id: 'seances',
  name: 'Séances de sport',
  category: 'Suivi',
  summary: 'Quatre séances : prévu, réalisé et ressenti.',
  order: 4,
  fields: [
    { key: 'seances', label: 'Séances prévues (une par ligne)', kind: 'list', max: 4, placeholder: 'Laisse vide pour les écrire à la main' },
  ],
  Page({ week, values }) {
    const planned = toList(values.seances)
    const top = 16
    const height = (BOTTOM - top) / 4
    const middle = LEFT + 34
    return (
      <>
        <Heading week={week}>Mes séances</Heading>
        {[0, 1, 2, 3].map((i) => {
          const y = top + i * height
          return (
            <g key={i}>
              {planned[i] && (
                <Text x={LEFT + 8} y={y + 6} size={3.1} font="bold" width={RIGHT - LEFT - 8}>
                  {planned[i]}
                </Text>
              )}
              <Text x={LEFT} y={y + 7.2} size={6.4} font="display">
                {i + 1}
              </Text>
              <Rule y={y + 7.4} x1={LEFT + 7} />
              <Label x={LEFT} y={y + 12.8} size={2.4}>
                Jour
              </Label>
              <Rule y={y + 13.2} x1={LEFT + 6.5} x2={middle - 3} />
              <Label x={middle} y={y + 12.8} size={2.4}>
                Durée
              </Label>
              <Rule y={y + 13.2} x1={middle + 8} />
              <Label x={LEFT} y={y + 18} size={2.4}>
                Ressenti
              </Label>
              {[0, 1, 2, 3, 4].map((n) => (
                <Circle key={n} x={LEFT + 13.5 + n * 3.9} y={y + 17.2} r={1.4} />
              ))}
              <Rule y={y + 18.4} x1={middle} />
              {i < 3 && <Rule y={y + height} weight={0.28} tone="full" />}
            </g>
          )
        })}
      </>
    )
  },
})
