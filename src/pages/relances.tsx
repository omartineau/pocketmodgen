import { definePage, toList } from '../page'
import { BOTTOM, Checkbox, Heading, Label, LEFT, RIGHT, Rule, steps, Text } from '../kit'

export default definePage({
  id: 'relances',
  name: { fr: 'Personnes à contacter', en: 'People to contact' },
  category: 'daily',
  summary: { fr: 'Qui appeler, à qui écrire, qui relancer, et à quel sujet.', en: 'Who to call, write to or follow up with, and about what.' },
  order: 3,
  fields: [{ key: 'personnes', label: { fr: 'Personnes (une par ligne)', en: 'People (one per line)' }, kind: 'list', chars: 14, max: 11, placeholder: { fr: 'Facultatif', en: 'Optional' } }],
  Page({ week, values, t }) {
    const people = toList(values.personnes)
    const subject = LEFT + 30
    return (
      <>
        <Heading week={week}>{t({ fr: 'À contacter', en: 'Get in touch' })}</Heading>
        <Label x={LEFT + 5} y={19.8} width={subject - LEFT - 7}>
          {t({ fr: 'Qui', en: 'Who' })}
        </Label>
        <Label x={subject} y={19.8} width={RIGHT - subject}>
          {t({ fr: 'Au sujet de', en: 'About' })}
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
