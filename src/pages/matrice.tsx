import { definePage } from '../page'
import { BOTTOM, Box, Heading, Label, LEFT, RIGHT, Rules, Text, WIDTH } from '../kit'

const QUADRANTS = [
  { title: 'À faire', hint: 'urgent, important' },
  { title: 'À planifier', hint: 'important, pas urgent' },
  { title: 'À déléguer', hint: 'urgent, pas important' },
  { title: 'À laisser', hint: 'ni l’un ni l’autre' },
]

export default definePage({
  id: 'matrice',
  name: 'Matrice des priorités',
  category: 'Objectifs',
  summary: 'Trie les tâches selon l’urgence et l’importance (Eisenhower).',
  order: 3,
  Page({ week }) {
    const gap = 2
    const top = 18
    const width = (WIDTH - gap) / 2
    const height = (BOTTOM - top - gap) / 2
    return (
      <>
        <Heading week={week}>Priorités</Heading>
        {QUADRANTS.map(({ title, hint }, i) => {
          const x = i % 2 ? RIGHT - width : LEFT
          const y = top + (i > 1 ? height + gap : 0)
          return (
            <g key={title}>
              <Box x={x} y={y} width={width} height={height} />
              <Label x={x + 2} y={y + 4.4} size={2.9}>
                {title}
              </Label>
              <Text x={x + 2} y={y + 7.8} size={2.1}>
                {hint}
              </Text>
              <Rules from={y + 14.6} to={y + height - 1.5} step={5.7} x1={x + 2} x2={x + width - 2} />
            </g>
          )
        })}
      </>
    )
  },
})
