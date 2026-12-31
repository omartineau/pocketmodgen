import { definePage } from '../page'
import { CENTER, Column, Heading, Rule, steps } from '../kit'

export default definePage({
  id: 'notes-carreaux',
  name: { fr: 'Notes à carreaux', en: 'Squared notes' },
  category: 'notes',
  summary: { fr: 'Un quadrillage de 5 mm, pratique pour les schémas et les tableaux.', en: 'A 5 mm grid, handy for diagrams and tables.' },
  order: 3,
  fields: [{ key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', chars: 24, placeholder: { fr: 'Sans titre', en: 'No title' } }],
  Page({ week, values }) {
    const top = values.titre ? 18.5 : 8.5
    return (
      <>
        {values.titre && <Heading week={week}>{values.titre}</Heading>}
        {steps(top, 98.5, 5).map((y) => (
          <Rule key={y} y={y} x1={CENTER - 30} x2={CENTER + 30} weight={0.15} />
        ))}
        {steps(CENTER - 30, CENTER + 30, 5).map((x) => (
          <Column key={x} x={x} y1={top} y2={98.5} weight={0.15} />
        ))}
      </>
    )
  },
})
