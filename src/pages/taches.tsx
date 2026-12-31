import { definePage, toList } from '../page'
import { Checklist, Heading } from '../kit'

export default definePage({
  id: 'taches',
  name: 'Liste à cocher',
  category: 'Planning',
  summary: 'Douze lignes à cocher, avec le titre de ton choix.',
  order: 4,
  fields: [
    { key: 'titre', label: 'Titre', kind: 'text', default: 'À faire' },
    { key: 'elements', label: 'Éléments (un par ligne)', kind: 'list', max: 12, placeholder: 'Laisse vide pour les écrire à la main' },
  ],
  Page({ week, values }) {
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        <Checklist items={toList(values.elements)} from={23.5} step={6.8} />
      </>
    )
  },
})
