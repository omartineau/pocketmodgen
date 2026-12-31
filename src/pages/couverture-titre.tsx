import { definePage } from '../page'
import { BOTTOM, Box, LEFT, Paragraph, RIGHT, Rule, Text, TOP, WIDTH } from '../kit'
import { weekRange } from '../week'

export default definePage({
  id: 'couverture-titre',
  name: { fr: 'Couverture titre', en: 'Title cover' },
  category: 'covers',
  summary: { fr: 'Un titre libre, pour un projet, un voyage ou un carnet.', en: 'Your own title, for a project, a trip or a notebook.' },
  order: 2,
  fields: [
    { key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', chars: 28, default: { fr: 'Mon carnet', en: 'My notebook' } },
    { key: 'sousTitre', label: { fr: 'Sous-titre', en: 'Subtitle' }, kind: 'text', chars: 70, placeholder: { fr: 'Facultatif', en: 'Optional' } },
    { key: 'nom', label: { fr: 'Nom', en: 'Name' }, kind: 'text', chars: 36, placeholder: { fr: 'Facultatif', en: 'Optional' } },
  ],
  Page({ week, values, t, lang }) {
    return (
      <>
        <Box x={LEFT} y={TOP} width={WIDTH} height={BOTTOM - TOP} radius={2.4} />
        <Paragraph x={LEFT + 5} y={25} size={10.5} font="display" leading={10.6} width={WIDTH - 10} maxLines={4} fit>
          {values.titre}
        </Paragraph>
        <Paragraph x={LEFT + 5} y={69} size={3.6} width={WIDTH - 10} maxLines={3}>
          {values.sousTitre}
        </Paragraph>
        <Rule y={84} x1={LEFT + 5} x2={RIGHT - 5} weight={0.55} tone="full" />
        <Text x={LEFT + 5} y={89} size={2.9} font="bold" width={WIDTH - 10}>
          {t({ fr: 'Semaine {n}', en: 'Week {n}' }, { n: week.number })}
        </Text>
        <Text x={LEFT + 5} y={93.4} size={2.7} width={WIDTH - 10} fit={!values.nom}>
          {values.nom || weekRange(week, lang)}
        </Text>
      </>
    )
  },
})
