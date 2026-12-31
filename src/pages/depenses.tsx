import { definePage } from '../page'
import { BOTTOM, Box, Column, Heading, Label, LEFT, RIGHT, Rules, Text, WIDTH } from '../kit'

export default definePage({
  id: 'depenses',
  name: { fr: 'Dépenses', en: 'Expenses' },
  category: 'tracking',
  summary: { fr: 'Chaque dépense notée au fil de l’eau, avec le total de la semaine.', en: 'Each expense as it happens, with the total for the week.' },
  order: 6,
  fields: [{ key: 'budget', label: { fr: 'Budget de la semaine', en: 'Budget for the week' }, kind: 'text', chars: 14, placeholder: { fr: 'Par exemple 150 €', en: 'For example €150' } }],
  Page({ week, values, t }) {
    const total = BOTTOM - 8
    return (
      <>
        <Heading week={week}>{t({ fr: 'Dépenses', en: 'Expenses' })}</Heading>
        <Label x={LEFT} y={19.6} width={9.5}>
          {t({ fr: 'Jour', en: 'Day' })}
        </Label>
        <Label x={LEFT + 12} y={19.6} width={WIDTH - 28}>
          {t({ fr: 'Quoi', en: 'What' })}
        </Label>
        <Label x={RIGHT} y={19.6} anchor="end" width={14}>
          {t({ fr: 'Montant', en: 'Amount' })}
        </Label>
        <Rules from={27.5} to={total - 2} step={6.7} />
        <Column x={LEFT + 10.5} y1={17} y2={total - 2} />
        <Column x={RIGHT - 15} y1={17} y2={total - 2} />
        <Box x={LEFT} y={total} width={WIDTH} height={8} filled />
        <Text x={LEFT + 2} y={total + 5} size={2.7} width={31} fit>
          {`${t({ fr: 'Budget :', en: 'Budget:' })} ${values.budget}`}
        </Text>
        <Label x={RIGHT - 28} y={total + 5} size={2.7} width={12}>
          {t({ fr: 'Total :', en: 'Total:' })}
        </Label>
      </>
    )
  },
})
