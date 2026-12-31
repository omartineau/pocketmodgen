import { definePage } from '../page'
import { BOTTOM, Box, Column, Heading, Label, LEFT, RIGHT, Rules, Text, WIDTH } from '../kit'

export default definePage({
  id: 'depenses',
  name: 'Dépenses',
  category: 'Suivi',
  summary: 'Chaque dépense notée au fil de l’eau, avec le total de la semaine.',
  order: 6,
  fields: [{ key: 'budget', label: 'Budget de la semaine', kind: 'text', placeholder: 'Par exemple 150 €' }],
  Page({ week, values }) {
    const total = BOTTOM - 8
    return (
      <>
        <Heading week={week}>Dépenses</Heading>
        <Label x={LEFT} y={19.6}>
          Jour
        </Label>
        <Label x={LEFT + 12} y={19.6}>
          Quoi
        </Label>
        <Label x={RIGHT} y={19.6} anchor="end">
          Montant
        </Label>
        <Rules from={27.5} to={total - 2} step={6.7} />
        <Column x={LEFT + 10.5} y1={17} y2={total - 2} />
        <Column x={RIGHT - 15} y1={17} y2={total - 2} />
        <Box x={LEFT} y={total} width={WIDTH} height={8} filled />
        <Text x={LEFT + 2} y={total + 5} size={2.7} width={30}>
          {values.budget ? `Budget : ${values.budget}` : 'Budget :'}
        </Text>
        <Label x={RIGHT - 28} y={total + 5} size={2.7}>
          Total :
        </Label>
      </>
    )
  },
})
