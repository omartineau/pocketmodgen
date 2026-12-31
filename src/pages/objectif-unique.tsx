import { definePage } from '../page'
import { Heading, LEFT, Paragraph, Section, WIDTH } from '../kit'

export default definePage({
  id: 'objectif-unique',
  name: 'Un seul objectif',
  category: 'Objectifs',
  summary: 'Le résultat visé, sa raison, l’obstacle probable et la parade.',
  order: 2,
  fields: [
    { key: 'titre', label: 'Titre', kind: 'text', default: 'Mon objectif' },
    { key: 'objectif', label: 'Objectif', kind: 'text', placeholder: 'Laisse vide pour l’écrire à la main' },
  ],
  Page({ week, values }) {
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        <Section y={20} label="D’ici dimanche, je veux" lines={2}>
          {values.objectif && (
            <Paragraph x={LEFT} y={25.2} size={3.4} font="bold" leading={6.6} width={WIDTH} maxLines={2}>
              {values.objectif}
            </Paragraph>
          )}
        </Section>
        <Section y={38} label="C’est important parce que" lines={2} />
        <Section y={56} label="Ce sera réussi quand" lines={1} />
        <Section y={67.5} label="Ce qui risque de me bloquer" lines={1} />
        <Section y={79} label="Dans ce cas, je" lines={1} />
        <Section y={90.5} label="Premier pas, et quand" lines={1} />
      </>
    )
  },
})
