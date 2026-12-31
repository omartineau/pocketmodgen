import { definePage } from '../page'
import { BOTTOM, Circle, Heading, Label, LEFT, RIGHT, Section } from '../kit'

export default definePage({
  id: 'bilan',
  name: { fr: 'Bilan de la semaine', en: 'Weekly review' },
  category: 'review',
  summary: { fr: 'Cinq minutes le dimanche : réussites, blocages, leçon, suite.', en: 'Five minutes on Sunday: wins, snags, a lesson, what’s next.' },
  order: 1,
  Page({ week, t }) {
    return (
      <>
        <Heading week={week}>{t({ fr: 'Bilan', en: 'Review' })}</Heading>
        <Section y={20} label={t({ fr: 'Mes réussites', en: 'My wins' })} lines={3} step={6.2} />
        <Section y={44} label={t({ fr: 'Ce qui a coincé', en: 'What got stuck' })} lines={2} step={6.2} />
        <Section y={62} label={t({ fr: 'Ce que j’ai appris', en: 'What I learned' })} lines={1} />
        <Section y={74} label={t({ fr: 'La semaine prochaine, je change', en: 'Next week, I’ll change' })} lines={2} step={6.2} />
        <Label x={LEFT} y={BOTTOM - 1.8} width={13}>
          {t({ fr: 'Ma note', en: 'My score' })}
        </Label>
        {Array.from({ length: 10 }, (_, i) => (
          <Circle key={i} x={RIGHT - 1.8 - (9 - i) * 4.7} y={BOTTOM - 2.7} r={1.7} />
        ))}
      </>
    )
  },
})
