import { definePage } from '../page'
import { BOTTOM, CENTER, Heading, steps } from '../kit'
import { useInk } from '../ink'

export default definePage({
  id: 'notes-points',
  name: 'Notes à points',
  category: 'Notes',
  summary: 'Une trame de points à 5 mm, pour écrire, dessiner ou tracer.',
  order: 2,
  fields: [{ key: 'titre', label: 'Titre', kind: 'text', placeholder: 'Sans titre' }],
  Page({ week, values }) {
    const ink = useInk()
    return (
      <>
        {values.titre && <Heading week={week}>{values.titre}</Heading>}
        {steps(values.titre ? 21.5 : 11.5, BOTTOM, 5).map((y) =>
          steps(CENTER - 30, CENTER + 30, 5).map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r={0.25} fill={ink.line} />),
        )}
      </>
    )
  },
})
