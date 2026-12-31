import { definePage } from '../page'
import { BOTTOM, Heading, Label, labelWidth, LEFT, Rule } from '../kit'
import { dayName } from '../week'

export default definePage({
  id: 'bons-moments',
  name: { fr: 'Un bon moment par jour', en: 'One good moment a day' },
  category: 'review',
  summary: { fr: 'Deux lignes chaque soir pour garder une trace de ce qui a fait du bien.', en: 'Two lines every evening to keep track of what felt good.' },
  order: 2,
  Page({ week, t, lang }) {
    const step = (BOTTOM - 16) / 7
    const names = week.days.map((day) => dayName(day, lang))
    const line = LEFT + Math.max(17, ...names.map((name) => labelWidth(name) + 2))
    return (
      <>
        <Heading week={week}>{t({ fr: 'Un bon moment par jour', en: 'One good moment a day' })}</Heading>
        {names.map((name, i) => {
          const y = 16 + i * step
          return (
            <g key={i}>
              <Label x={LEFT} y={y + 5}>
                {name}
              </Label>
              <Rule y={y + 5.6} x1={line} />
              <Rule y={y + step} />
            </g>
          )
        })}
      </>
    )
  },
})
