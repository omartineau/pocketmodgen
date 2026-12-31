import { definePage } from '../page'
import { BOTTOM, Heading, Rules } from '../kit'

export default definePage({
  id: 'notes-lignes',
  name: { fr: 'Notes lignées', en: 'Lined notes' },
  category: 'notes',
  summary: { fr: 'Des lignes, avec ou sans titre.', en: 'Lines, with or without a title.' },
  order: 1,
  fields: [{ key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', chars: 24, default: { fr: 'Notes', en: 'Notes' }, placeholder: { fr: 'Sans titre', en: 'No title' } }],
  Page({ week, values }) {
    return (
      <>
        {values.titre && <Heading week={week}>{values.titre}</Heading>}
        <Rules from={values.titre ? 23.4 : 16.6} to={BOTTOM} step={6.8} />
      </>
    )
  },
})
