import { definePage } from '../page'
import { BOTTOM, Circle, Heading, Label, LEFT, RIGHT, Rule, Text } from '../kit'
import { dayShort } from '../week'

export default definePage({
  id: 'sante',
  name: { fr: 'Sommeil, eau, mouvement', en: 'Sleep, water, movement' },
  category: 'tracking',
  summary: { fr: 'Heures de sommeil, verres d’eau et minutes d’activité, jour par jour.', en: 'Hours of sleep, glasses of water and active minutes, day by day.' },
  order: 3,
  Page({ week, t, lang }) {
    const step = (BOTTOM - 21) / 7
    const water = LEFT + 24
    return (
      <>
        <Heading week={week}>{t({ fr: 'Prendre soin de moi', en: 'Taking care of me' })}</Heading>
        <Label x={LEFT + 20} y={19.8} size={2.4} anchor="end" width={20}>
          {t({ fr: 'Sommeil', en: 'Sleep' })}
        </Label>
        <Label x={water} y={19.8} size={2.4} width={20}>
          {t({ fr: 'Verres d’eau', en: 'Water' })}
        </Label>
        <Label x={RIGHT} y={19.8} size={2.4} anchor="end" width={16}>
          {t({ fr: 'Activité', en: 'Activity' })}
        </Label>
        {week.days.map((day, i) => {
          const y = 21 + (i + 1) * step
          const base = y - 3.4
          return (
            <g key={i}>
              <Label x={LEFT} y={base}>
                {dayShort(day, lang)}
              </Label>
              <Text x={LEFT + 20} y={base} size={2.5} anchor="end">
                {t({ fr: 'h', en: 'h' })}
              </Text>
              {Array.from({ length: 8 }, (_, n) => (
                <Circle key={n} x={water + 1.4 + (n % 4) * 4.2} y={base - 2.9 + Math.floor(n / 4) * 4.2} r={1.5} />
              ))}
              <Text x={RIGHT} y={base} size={2.5} anchor="end">
                {t({ fr: 'min', en: 'min' })}
              </Text>
              <Rule y={y} weight={0.28} tone="full" />
            </g>
          )
        })}
      </>
    )
  },
})
