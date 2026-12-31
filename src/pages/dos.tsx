import { definePage } from '../page'
import { BODY, BOTTOM, Box, Checklist, Heading, Label, LEFT, Rule, Text, WIDTH } from '../kit'

export default definePage({
  id: 'dos',
  name: { fr: 'Dos du livret', en: 'Back cover' },
  category: 'covers',
  summary: { fr: 'Ce qui passe à la semaine suivante, et à qui rendre le livret.', en: 'What moves to next week, and who to return the booklet to.' },
  order: 3,
  fields: [
    { key: 'nom', label: { fr: 'Nom', en: 'Name' }, kind: 'text', chars: 35, placeholder: { fr: 'Laisse vide pour l’écrire à la main', en: 'Leave empty to write it by hand' } },
    { key: 'contact', label: { fr: 'Téléphone ou e-mail', en: 'Phone or email' }, kind: 'text', chars: 35, placeholder: { fr: 'Facultatif', en: 'Optional' } },
  ],
  Page({ week, values, t }) {
    const y = 78
    return (
      <>
        <Heading week={week}>{t({ fr: 'Pour la suite', en: 'Next up' })}</Heading>
        <Label x={LEFT} y={BODY + 1.5} width={WIDTH}>
          {t({ fr: 'À reporter la semaine prochaine', en: 'Carry over to next week' })}
        </Label>
        <Checklist from={BODY + 9} to={y - 5} />
        <Box x={LEFT} y={y} width={WIDTH} height={BOTTOM - y} filled />
        <Label x={LEFT + 3} y={y + 5} width={WIDTH - 6}>
          {t({ fr: 'Trouvé ? Merci de me le rendre', en: 'Found this? Please return it to me' })}
        </Label>
        {[values.nom, values.contact].map((value, i) => {
          const line = y + 11.5 + i * 6.2
          return value ? (
            <Text key={i} x={LEFT + 3} y={line - 0.8} size={3} width={WIDTH - 6}>
              {value}
            </Text>
          ) : (
            <Rule key={i} y={line} x1={LEFT + 3} x2={LEFT + WIDTH - 3} />
          )
        })}
      </>
    )
  },
})
