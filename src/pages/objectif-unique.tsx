import { definePage } from '../page'
import { Heading, LEFT, Paragraph, Section, WIDTH } from '../kit'

export default definePage({
  id: 'objectif-unique',
  name: { fr: 'Un seul objectif', en: 'One goal only' },
  category: 'goals',
  summary: { fr: 'Le résultat visé, sa raison, l’obstacle probable et la parade.', en: 'The result you want, why, the likely obstacle and your answer to it.' },
  order: 2,
  fields: [
    { key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', chars: 24, default: { fr: 'Mon objectif', en: 'My goal' } },
    { key: 'objectif', label: { fr: 'Objectif', en: 'Goal' }, kind: 'text', chars: 62, placeholder: { fr: 'Laisse vide pour l’écrire à la main', en: 'Leave empty to write it by hand' } },
  ],
  Page({ week, values, t }) {
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        <Section y={20} label={t({ fr: 'D’ici dimanche, je veux', en: 'By Sunday, I want to' })} lines={2}>
          {values.objectif && (
            <Paragraph x={LEFT} y={25.2} size={3.4} font="bold" leading={6.6} width={WIDTH} maxLines={2}>
              {values.objectif}
            </Paragraph>
          )}
        </Section>
        <Section y={38} label={t({ fr: 'C’est important parce que', en: 'It matters because' })} lines={2} />
        <Section y={56} label={t({ fr: 'Ce sera réussi quand', en: 'I’ll know it’s done when' })} lines={1} />
        <Section y={67.5} label={t({ fr: 'Ce qui risque de me bloquer', en: 'What might get in my way' })} lines={1} />
        <Section y={79} label={t({ fr: 'Dans ce cas, je', en: 'If so, I will' })} lines={1} />
        <Section y={90.5} label={t({ fr: 'Premier pas, et quand', en: 'First step, and when' })} lines={1} />
      </>
    )
  },
})
