import { definePage } from '../page'
import { BOTTOM, Circle, Heading, Label, LEFT, RIGHT, Rule, WIDTH } from '../kit'

export default definePage({
  id: 'concentration',
  name: { fr: 'Blocs de concentration', en: 'Focus blocks' },
  category: 'tracking',
  summary: { fr: 'Une pastille par bloc de 25 minutes, tâche par tâche.', en: 'One circle per 25-minute block, task by task.' },
  order: 5,
  Page({ week, t }) {
    const rows = 7
    const step = (BOTTOM - 21) / rows
    return (
      <>
        <Heading week={week}>{t({ fr: 'Concentration', en: 'Focus' })}</Heading>
        <Label x={LEFT} y={19.8} size={2.4} width={20}>
          {t({ fr: 'Tâche', en: 'Task' })}
        </Label>
        <Label x={RIGHT} y={19.8} size={2.4} anchor="end" width={WIDTH - 22}>
          {t({ fr: '1 rond = 25 min', en: '1 circle = 25 min' })}
        </Label>
        {Array.from({ length: rows }, (_, i) => {
          const y = 21 + (i + 1) * step
          return (
            <g key={i}>
              <Rule y={y - 4.6} />
              {Array.from({ length: 12 }, (_, n) => (
                <Circle key={n} x={RIGHT - 1.6 - (11 - n) * 4.2} y={y - 1.9} r={1.4} />
              ))}
            </g>
          )
        })}
      </>
    )
  },
})
