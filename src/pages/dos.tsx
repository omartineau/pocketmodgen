import { definePage } from '../page'
import { BODY, BOTTOM, Box, Checklist, Heading, Label, LEFT, Rule, Text, WIDTH } from '../kit'

export default definePage({
  id: 'dos',
  name: 'Dos du livret',
  category: 'Couvertures',
  summary: 'Ce qui passe à la semaine suivante, et à qui rendre le livret.',
  order: 3,
  fields: [
    { key: 'nom', label: 'Nom', kind: 'text', placeholder: 'Laisse vide pour l’écrire à la main' },
    { key: 'contact', label: 'Téléphone ou e-mail', kind: 'text', placeholder: 'Facultatif' },
  ],
  Page({ week, values }) {
    const y = 78
    return (
      <>
        <Heading week={week}>Pour la suite</Heading>
        <Label x={LEFT} y={BODY + 1.5}>
          À reporter la semaine prochaine
        </Label>
        <Checklist from={BODY + 9} to={y - 5} />
        <Box x={LEFT} y={y} width={WIDTH} height={BOTTOM - y} filled />
        <Label x={LEFT + 3} y={y + 5}>
          Trouvé ? Merci de me le rendre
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
