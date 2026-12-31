import { definePage } from '../page'
import { BOTTOM, Column, Heading, Label, LEFT, Rules, WIDTH } from '../kit'

export default definePage({
  id: 'rendez-vous',
  name: { fr: 'Rendez-vous', en: 'Appointments' },
  category: 'planning',
  summary: { fr: 'Jour, heure et sujet de chaque rendez-vous ou échéance.', en: 'Day, time and subject of each appointment or deadline.' },
  order: 5,
  Page({ week, t }) {
    return (
      <>
        <Heading week={week}>{t({ fr: 'Rendez-vous', en: 'Appointments' })}</Heading>
        <Label x={LEFT} y={19.6} width={10.5}>
          {t({ fr: 'Jour', en: 'Day' })}
        </Label>
        <Label x={LEFT + 13} y={19.6} width={10.5}>
          {t({ fr: 'Heure', en: 'Time' })}
        </Label>
        <Label x={LEFT + 26} y={19.6} width={WIDTH - 26}>
          {t({ fr: 'Avec qui, où, pour quoi', en: 'Who, where, what for' })}
        </Label>
        <Rules from={28} to={BOTTOM} step={7.1} />
        <Column x={LEFT + 11.5} y1={17} y2={BOTTOM} />
        <Column x={LEFT + 24.5} y1={17} y2={BOTTOM} />
      </>
    )
  },
})
