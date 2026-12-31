import { definePage } from '../page'
import { BOTTOM, Checklist, Heading, Label, LEFT, RIGHT, Rule, Section } from '../kit'

export default definePage({
  id: 'reunion',
  name: 'Compte rendu de réunion',
  category: 'Notes',
  summary: 'Participants, notes, décisions et actions à suivre.',
  order: 4,
  fields: [{ key: 'titre', label: 'Sujet', kind: 'text', default: 'Réunion' }],
  Page({ week, values }) {
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        <Label x={LEFT} y={21}>
          Date
        </Label>
        <Rule y={21.6} x1={LEFT + 7} x2={LEFT + 21} />
        <Label x={LEFT + 23} y={21}>
          Avec
        </Label>
        <Rule y={21.6} x1={LEFT + 30} x2={RIGHT} />
        <Section y={27} label="Notes" lines={4} step={6.5} />
        <Section y={58.5} label="Décisions" lines={2} step={6.5} />
        <Label x={LEFT} y={77}>
          Actions : qui, quoi, pour quand
        </Label>
        <Checklist from={84.4} to={BOTTOM} step={7.2} />
      </>
    )
  },
})
