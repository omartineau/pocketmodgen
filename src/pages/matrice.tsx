import { definePage } from '../page'
import { BOTTOM, Box, Heading, Label, LEFT, RIGHT, Rules, Text, WIDTH } from '../kit'

const QUADRANTS = [
  { title: { fr: 'À faire', en: 'Do' }, hint: { fr: 'urgent, important', en: 'urgent, important' } },
  { title: { fr: 'À planifier', en: 'Schedule' }, hint: { fr: 'important, pas urgent', en: 'important, not urgent' } },
  { title: { fr: 'À déléguer', en: 'Delegate' }, hint: { fr: 'urgent, pas important', en: 'urgent, not important' } },
  { title: { fr: 'À laisser', en: 'Drop' }, hint: { fr: 'ni l’un ni l’autre', en: 'neither one' } },
]

export default definePage({
  id: 'matrice',
  name: { fr: 'Matrice des priorités', en: 'Priority matrix' },
  category: 'goals',
  summary: { fr: 'Trie les tâches selon l’urgence et l’importance (Eisenhower).', en: 'Sort tasks by urgency and importance (Eisenhower).' },
  order: 3,
  Page({ week, t }) {
    const gap = 2
    const top = 18
    const width = (WIDTH - gap) / 2
    const height = (BOTTOM - top - gap) / 2
    return (
      <>
        <Heading week={week}>{t({ fr: 'Priorités', en: 'Priorities' })}</Heading>
        {QUADRANTS.map(({ title, hint }, i) => {
          const x = i % 2 ? RIGHT - width : LEFT
          const y = top + (i > 1 ? height + gap : 0)
          return (
            <g key={i}>
              <Box x={x} y={y} width={width} height={height} />
              <Label x={x + 2} y={y + 4.4} size={2.9} width={width - 4}>
                {t(title)}
              </Label>
              <Text x={x + 2} y={y + 7.8} size={2.1} width={width - 4} fit>
                {t(hint)}
              </Text>
              <Rules from={y + 14.6} to={y + height - 1.5} step={5.7} x1={x + 2} x2={x + width - 2} />
            </g>
          )
        })}
      </>
    )
  },
})
