import { definePage } from '../page'
import { BOTTOM, Heading, Rules } from '../kit'

export default definePage({
  id: 'notes-lignes',
  name: 'Notes lignées',
  category: 'Notes',
  summary: 'Des lignes, avec ou sans titre.',
  order: 1,
  fields: [{ key: 'titre', label: 'Titre', kind: 'text', default: 'Notes', placeholder: 'Sans titre' }],
  Page({ week, values }) {
    return (
      <>
        {values.titre && <Heading week={week}>{values.titre}</Heading>}
        <Rules from={values.titre ? 23.4 : 16.6} to={BOTTOM} step={6.8} />
      </>
    )
  },
})
