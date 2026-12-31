import { definePage } from '../page'
import { BOTTOM, Checklist, Heading, Label, LEFT, RIGHT, Rule, Section } from '../kit'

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
        <Label x={LEFT} y={21}>
          {t({ fr: 'Date', en: 'Date' })}
        </Label>
        <Rule y={21.6} x1={LEFT + 7} x2={LEFT + 21} />
        <Label x={LEFT + 23} y={21}>
          {t({ fr: 'Avec', en: 'With' })}
        </Label>
        <Rule y={21.6} x1={LEFT + 30} x2={RIGHT} />
        <Section y={27} label={t({ fr: 'Notes', en: 'Notes' })} lines={4} step={6.5} />
        <Section y={58.5} label={t({ fr: 'Décisions', en: 'Decisions' })} lines={2} step={6.5} />
        <Label x={LEFT} y={77}>
          {t({ fr: 'Actions : qui, quoi, pour quand', en: 'Actions: who, what, by when' })}
        </Label>
        <Checklist from={84.4} to={BOTTOM} step={7.2} />
      </>
    )
  },
})
