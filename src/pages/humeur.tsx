import { definePage } from '../page'
import { BOTTOM, Column, Heading, Label, LEFT, RIGHT, Rule, Section } from '../kit'
import { dayInitial } from '../week'

const LEVELS = [
  { fr: 'Au top', en: 'Great' },
  { fr: 'Bien', en: 'Good' },
  { fr: 'Moyen', en: 'Okay' },
  { fr: 'Bas', en: 'Low' },
  { fr: 'À plat', en: 'Drained' },
]

export default definePage({
  id: 'humeur',
  name: { fr: 'Énergie et humeur', en: 'Energy and mood' },
  category: 'tracking',
  summary: { fr: 'Une courbe à tracer jour après jour, puis ce qui l’explique.', en: 'A curve to draw day after day, then what explains it.' },
  order: 2,
  Page({ week, t, lang }) {
    const left = LEFT + 11
    const top = 21
    const bottom = 57
    const column = (RIGHT - left) / 7
    const row = (bottom - top) / 4
    return (
      <>
        <Heading week={week}>{t({ fr: 'Énergie et humeur', en: 'Energy and mood' })}</Heading>
        {LEVELS.map((level, i) => (
          <g key={i}>
            <Label x={LEFT} y={top + i * row + 0.9} size={2.4} width={10.4}>
              {t(level)}
            </Label>
            <Rule y={top + i * row} x1={left} />
          </g>
        ))}
        {week.days.map((day, i) => {
          const x = left + column * (i + 0.5)
          return (
            <g key={i}>
              <Column x={x} y1={top} y2={bottom} />
              <Label x={x} y={bottom + 4.2} anchor="middle">
                {dayInitial(day, lang)}
              </Label>
            </g>
          )
        })}
        <Section y={68.5} label={t({ fr: 'Ce qui m’a donné de l’énergie', en: 'What gave me energy' })} lines={2} step={6.2} />
        <Section y={86} label={t({ fr: 'Ce qui m’en a pris', en: 'What drained me' })} lines={2} step={(BOTTOM - 86) / 2} />
      </>
    )
  },
})
