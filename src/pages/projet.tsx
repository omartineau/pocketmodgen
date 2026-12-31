import { definePage, toList } from '../page'
import { BOTTOM, Checklist, Column, Heading, Label, LEFT, RIGHT, Rules, Section } from '../kit'

export default definePage({
  id: 'projet',
  name: 'Suivi de projet',
  category: 'Objectifs',
  summary: 'Résultat attendu, prochaines actions datées, ce que tu attends des autres.',
  order: 4,
  fields: [
    { key: 'titre', label: 'Nom du projet', kind: 'text', default: 'Projet' },
    { key: 'actions', label: 'Prochaines actions (une par ligne)', kind: 'list', max: 6, placeholder: 'Facultatif' },
  ],
  Page({ week, values }) {
    const due = RIGHT - 13
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        <Section y={20} label="À la fin de la semaine, on a" lines={2} />
        <Label x={LEFT} y={39}>
          Prochaines actions
        </Label>
        <Label x={RIGHT} y={39} anchor="end">
          Pour le
        </Label>
        <Checklist items={toList(values.actions)} from={46} to={79.5} x2={due - 2} />
        <Rules from={46} to={79.5} step={6.6} x1={due} />
        <Column x={due - 1} y1={41} y2={79} />
        <Section y={85.5} label="J’attends une réponse de" lines={2} step={(BOTTOM - 85.5) / 2} />
      </>
    )
  },
})
