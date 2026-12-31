import { definePage, toList } from '../page'
import { BOTTOM, Checklist, Heading, LEFT, RIGHT, steps, WIDTH } from '../kit'

const FROM = 23.5
/** Treize lignes par colonne. */
const STEP = (BOTTOM - FROM) / 12

export default definePage({
  id: 'courses',
  name: { fr: 'Liste sur deux colonnes', en: 'Two-column list' },
  category: 'daily',
  summary: { fr: 'Pour les courses ou la valise : 26 cases courtes.', en: 'For shopping or packing: 26 short boxes.' },
  order: 2,
  fields: [
    { key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', chars: 24, default: { fr: 'Courses', en: 'Shopping' } },
    { key: 'elements', label: { fr: 'Éléments (un par ligne)', en: 'Items (one per line)' }, kind: 'list', chars: 15, max: 26, placeholder: { fr: 'Facultatif', en: 'Optional' } },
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
