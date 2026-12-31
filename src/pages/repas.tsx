import { definePage } from '../page'
import { BOTTOM, Column, Heading, Label, LEFT, RIGHT, Rule } from '../kit'
import { dayShort } from '../week'

export default definePage({
  id: 'repas',
  name: { fr: 'Menus de la semaine', en: 'Meal plan' },
  category: 'daily',
  summary: { fr: 'Midi et soir, du lundi au dimanche.', en: 'Lunch and dinner, Monday to Sunday.' },
  order: 1,
  Page({ week, t, lang }) {
    const left = LEFT + 9
    const middle = (left + RIGHT) / 2
    const step = (BOTTOM - 21) / 7
    return (
      <>
        <Heading week={week}>{t({ fr: 'Menus', en: 'Meals' })}</Heading>
        <Label x={left + 1.5} y={19.8} width={middle - left - 3}>
          {t({ fr: 'Midi', en: 'Lunch' })}
        </Label>
        <Label x={middle + 1.5} y={19.8} width={RIGHT - middle - 1.5}>
          {t({ fr: 'Soir', en: 'Dinner' })}
        </Label>
        {week.days.map((day, i) => (
          <g key={i}>
            <Label x={LEFT} y={21 + i * step + 5} width={8}>
              {dayShort(day, lang)}
            </Label>
            <Rule y={21 + (i + 1) * step} />
          </g>
        ))}
        <Column x={left} y1={17} y2={BOTTOM} />
        <Column x={middle} y1={17} y2={BOTTOM} />
      </>
    )
  },
})
