import { definePage, toList } from '../page'
import { BOTTOM, Checklist, Column, Heading, Label, LEFT, RIGHT, Rules, Section } from '../kit'

export default definePage({
  id: 'projet',
  name: { fr: 'Suivi de projet', en: 'Project tracker' },
  category: 'goals',
  summary: { fr: 'Résultat attendu, prochaines actions datées, ce que tu attends des autres.', en: 'Expected result, dated next actions, and what you are waiting for.' },
  order: 4,
  fields: [
    { key: 'titre', label: { fr: 'Nom du projet', en: 'Project name' }, kind: 'text', chars: 24, default: { fr: 'Projet', en: 'Project' } },
    { key: 'actions', label: { fr: 'Prochaines actions (une par ligne)', en: 'Next actions (one per line)' }, kind: 'list', chars: 27, max: 6, placeholder: { fr: 'Facultatif', en: 'Optional' } },
  ],
  Page({ week, values, t }) {
    const due = RIGHT - 13
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        <Section y={20} label={t({ fr: 'À la fin de la semaine, on a', en: 'By the end of the week, we have' })} lines={2} />
        <Label x={LEFT} y={39} width={due - LEFT - 2}>
          {t({ fr: 'Prochaines actions', en: 'Next actions' })}
        </Label>
        <Label x={RIGHT} y={39} anchor="end" width={13}>
          {t({ fr: 'Pour le', en: 'Due' })}
        </Label>
        <Checklist items={toList(values.actions)} from={46} to={79.5} x2={due - 2} />
        <Rules from={46} to={79.5} step={6.6} x1={due} />
        <Column x={due - 1} y1={41} y2={79} />
        <Section y={85.5} label={t({ fr: 'J’attends une réponse de', en: 'Waiting to hear from' })} lines={2} step={(BOTTOM - 85.5) / 2} />
      </>
    )
  },
})
