import { definePage } from '../page'
import { BOTTOM, Checklist, FillIn, Heading, Label, LEFT, RIGHT, Section, WIDTH } from '../kit'

export default definePage({
  id: 'reunion',
  name: { fr: 'Compte rendu de réunion', en: 'Meeting notes' },
  category: 'notes',
  summary: { fr: 'Participants, notes, décisions et actions à suivre.', en: 'People, notes, decisions and follow-up actions.' },
  order: 4,
  fields: [{ key: 'titre', label: { fr: 'Sujet', en: 'Subject' }, kind: 'text', chars: 24, default: { fr: 'Réunion', en: 'Meeting' } }],
  Page({ week, values, t }) {
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        <FillIn label={t({ fr: 'Date', en: 'Date' })} x={LEFT} x2={LEFT + 22} y={21} />
        <FillIn label={t({ fr: 'Avec', en: 'With' })} x={LEFT + 24} x2={RIGHT} y={21} />
        <Section y={27} label={t({ fr: 'Notes', en: 'Notes' })} lines={4} step={6.5} />
        <Section y={58.5} label={t({ fr: 'Décisions', en: 'Decisions' })} lines={2} step={6.5} />
        <Label x={LEFT} y={77} width={WIDTH}>
          {t({ fr: 'Actions : qui, quoi, pour quand', en: 'Actions: who, what, by when' })}
        </Label>
        <Checklist from={84.4} to={BOTTOM} step={7.2} />
      </>
    )
  },
})
