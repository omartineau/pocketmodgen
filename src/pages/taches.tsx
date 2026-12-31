import { definePage, toList } from '../page'
import { Checklist, Heading } from '../kit'

export default definePage({
  id: 'taches',
  name: { fr: 'Liste à cocher', en: 'Checklist' },
  category: 'planning',
  summary: { fr: 'Douze lignes à cocher, avec le titre de ton choix.', en: 'Twelve lines to tick, under a title of your choice.' },
  order: 4,
  fields: [
    { key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', chars: 24, default: { fr: 'À faire', en: 'To do' } },
    { key: 'elements', label: { fr: 'Éléments (un par ligne)', en: 'Items (one per line)' }, kind: 'list', chars: 36, max: 12, placeholder: { fr: 'Laisse vide pour les écrire à la main', en: 'Leave empty to write them by hand' } },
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
