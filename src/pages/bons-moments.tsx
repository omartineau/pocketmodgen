import { definePage } from '../page'
import { BOTTOM, Heading, Label, LEFT, Rule } from '../kit'
import { dayName } from '../week'

export default definePage({
  id: 'bons-moments',
  name: { fr: 'Un bon moment par jour', en: 'One good moment a day' },
  category: 'review',
  summary: { fr: 'Deux lignes chaque soir pour garder une trace de ce qui a fait du bien.', en: 'Two lines every evening to keep track of what felt good.' },
  order: 2,
  Page({ week, t, lang }) {
    const step = (BOTTOM - 16) / 7
    return (
      <>
        <Heading week={week}>{t({ fr: 'Un bon moment par jour', en: 'One good moment a day' })}</Heading>
        {week.days.map((day, i) => {
          const y = 16 + i * step
          return (
            <g key={i}>
              <Label x={LEFT} y={y + 5}>
                {dayName(day, lang)}
              </Label>
              <Rule y={y + 5.6} x1={LEFT + 17} />
              <Rule y={y + step} />
            </g>
          )
        })}
      </>
    )
  },
})
