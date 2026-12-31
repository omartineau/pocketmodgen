import { definePage } from '../page'
import { BOTTOM, Box, LEFT, Paragraph, RIGHT, Rule, Text, TOP, WIDTH } from '../kit'
import { weekRange } from '../week'

export default definePage({
  id: 'couverture-titre',
  name: 'Couverture titre',
  category: 'Couvertures',
  summary: 'Un titre libre, pour un projet, un voyage ou un carnet.',
  order: 2,
  fields: [
    { key: 'titre', label: 'Titre', kind: 'text', default: 'Mon carnet' },
    { key: 'sousTitre', label: 'Sous-titre', kind: 'text', placeholder: 'Facultatif' },
    { key: 'nom', label: 'Nom', kind: 'text', placeholder: 'Facultatif' },
  ],
  Page({ week, values }) {
    return (
      <>
        <Box x={LEFT} y={TOP} width={WIDTH} height={BOTTOM - TOP} radius={2.4} />
        <Paragraph x={LEFT + 5} y={25} size={10.5} font="display" leading={10.6} width={WIDTH - 10} maxLines={4}>
          {values.titre}
        </Paragraph>
        <Paragraph x={LEFT + 5} y={69} size={3.6} width={WIDTH - 10} maxLines={3}>
          {values.sousTitre}
        </Paragraph>
        <Rule y={84} x1={LEFT + 5} x2={RIGHT - 5} weight={0.55} tone="full" />
        <Text x={LEFT + 5} y={89} size={2.9} font="bold" width={WIDTH - 10}>
          {`Semaine ${week.number}`}
        </Text>
        <Text x={LEFT + 5} y={93.4} size={2.7} width={WIDTH - 10}>
          {values.nom || weekRange(week)}
        </Text>
      </>
    )
  },
})
