import { definePage, toList } from '../page'
import { BOTTOM, Checklist, Heading, LEFT, RIGHT, steps, WIDTH } from '../kit'

const FROM = 23.5
/** Treize lignes par colonne. */
const STEP = (BOTTOM - FROM) / 12

export default definePage({
  id: 'courses',
  name: 'Liste sur deux colonnes',
  category: 'Quotidien',
  summary: 'Pour les courses ou la valise : 26 cases courtes.',
  order: 2,
  fields: [
    { key: 'titre', label: 'Titre', kind: 'text', default: 'Courses' },
    { key: 'elements', label: 'Éléments (un par ligne)', kind: 'list', max: 26, placeholder: 'Facultatif' },
  ],
  Page({ week, values }) {
    const items = toList(values.elements)
    const perColumn = steps(FROM, BOTTOM, STEP).length
    const width = (WIDTH - 3) / 2
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        <Checklist items={items.slice(0, perColumn)} from={FROM} step={STEP} x2={LEFT + width} />
        <Checklist items={items.slice(perColumn)} from={FROM} step={STEP} x1={RIGHT - width} />
      </>
    )
  },
})
