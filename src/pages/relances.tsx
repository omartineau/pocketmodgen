import { definePage, toList } from '../page'
import { BOTTOM, Checkbox, Heading, Label, LEFT, RIGHT, Rule, steps, Text } from '../kit'

export default definePage({
  id: 'relances',
  name: 'Personnes à contacter',
  category: 'Quotidien',
  summary: 'Qui appeler, à qui écrire, qui relancer, et à quel sujet.',
  order: 3,
  fields: [{ key: 'personnes', label: 'Personnes (une par ligne)', kind: 'list', max: 11, placeholder: 'Facultatif' }],
  Page({ week, values }) {
    const people = toList(values.personnes)
    const subject = LEFT + 30
    return (
      <>
        <Heading week={week}>À contacter</Heading>
        <Label x={LEFT + 5} y={19.8}>
          Qui
        </Label>
        <Label x={subject} y={19.8}>
          Au sujet de
        </Label>
        {steps(28, BOTTOM, 7.1).map((y, i) => (
          <g key={i}>
            <Checkbox x={LEFT} y={y} />
            {people[i] && (
              <Text x={LEFT + 5.4} y={y - 1.4} width={subject - LEFT - 7.4}>
                {people[i]}
              </Text>
            )}
            <Rule y={y} x1={LEFT + 5} x2={subject - 2} />
            <Rule y={y} x1={subject} x2={RIGHT} />
          </g>
        ))}
      </>
    )
  },
})
