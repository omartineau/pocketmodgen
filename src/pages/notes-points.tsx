import { definePage } from '../page'
import { BOTTOM, CENTER, Heading, steps } from '../kit'
import { useInk } from '../ink'

export default definePage({
  id: 'notes-points',
  name: { fr: 'Notes à points', en: 'Dotted notes' },
  category: 'notes',
  summary: { fr: 'Une trame de points à 5 mm, pour écrire, dessiner ou tracer.', en: 'A 5 mm dot grid for writing, drawing or sketching.' },
  order: 2,
  fields: [{ key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', chars: 24, placeholder: { fr: 'Sans titre', en: 'No title' } }],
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
