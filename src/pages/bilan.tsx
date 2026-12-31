import { definePage } from '../page'
import { BOTTOM, Circle, Heading, Label, LEFT, RIGHT, Section } from '../kit'

export default definePage({
  id: 'bilan',
  name: 'Bilan de la semaine',
  category: 'Bilan',
  summary: 'Cinq minutes le dimanche : réussites, blocages, leçon, suite.',
  order: 1,
  Page({ week }) {
    return (
      <>
        <Heading week={week}>Bilan</Heading>
        <Section y={20} label="Mes réussites" lines={3} step={6.2} />
        <Section y={44} label="Ce qui a coincé" lines={2} step={6.2} />
        <Section y={62} label="Ce que j’ai appris" lines={1} />
        <Section y={74} label="La semaine prochaine, je change" lines={2} step={6.2} />
        <Label x={LEFT} y={BOTTOM - 1.8}>
          Ma note
        </Label>
        {Array.from({ length: 10 }, (_, i) => (
          <Circle key={i} x={RIGHT - 1.8 - (9 - i) * 4.7} y={BOTTOM - 2.7} r={1.7} />
        ))}
      </>
    )
  },
})
