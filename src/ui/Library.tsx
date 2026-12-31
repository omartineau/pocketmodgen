import { useMemo, useState } from 'preact/hooks'
import type { Booklet } from '../booklet'
import { CATALOG } from '../catalog'
import { findGoal, GOALS, type Goal } from '../goals'
import { useT } from '../i18n'
import { CATEGORIES, type Category } from '../page'
import { PagePreview } from '../Sheet'
import type { Week } from '../week'
import { startDrag } from './dnd'

type Filter = 'suggested' | 'all' | Category

interface Props {
  booklet: Booklet
  week: Week
  selected: number
  onGoal: (goal: Goal) => void
  onPage: (page: string) => void
  onAi: () => void
}

export function Library({ booklet, week, selected, onGoal, onPage, onAi }: Props) {
  const t = useT()
  const goal = findGoal(booklet.goal)
  const [filter, setFilter] = useState<Filter>(goal ? 'suggested' : 'all')

  const pages = useMemo(() => {
    if (filter === 'all' || (filter === 'suggested' && !goal)) return CATALOG
    if (filter !== 'suggested') return CATALOG.filter((p) => p.category === filter)
    const ids = new Set([...goal!.suggestions, ...goal!.pages.map((p) => (typeof p === 'string' ? p : p[0]))])
    return CATALOG.filter((p) => ids.has(p.id))
  }, [filter, goal])

  const filters: { id: Filter; label: string }[] = [
    ...(goal ? [{ id: 'suggested' as const, label: t({ fr: 'Conseillées', en: 'Suggested' }) }] : []),
    { id: 'all', label: t({ fr: 'Toutes', en: 'All' }) },
    ...(Object.keys(CATEGORIES) as Category[]).map((id) => ({ id, label: t(CATEGORIES[id]) })),
  ]

  return (
    <aside class="library">
      <section>
        <h2>{t({ fr: 'Mon objectif', en: 'My goal' })}</h2>
        <div class="goals">
          {GOALS.map((g) => (
            <button
              key={g.id}
              type="button"
              class="goal"
              aria-pressed={g.id === booklet.goal}
              title={t(g.summary)}
              onClick={() => {
                onGoal(g)
                setFilter('suggested')
              }}
            >
              {t(g.name)}
            </button>
          ))}
        </div>
        {goal && <p class="hint">{t(goal.summary)}</p>}
        <button type="button" class="secondary" aria-haspopup="dialog" onClick={onAi}>
          {t({ fr: 'Remplir avec mon IA', en: 'Fill it with my AI' })}
        </button>
      </section>

      <section>
        <h2>{t({ fr: 'Catalogue', en: 'Catalog' })}</h2>
        <p class="hint">
          {t(
            {
              fr: 'Clique sur une page pour la mettre à la place de la page {n}, ou glisse-la où tu veux.',
              en: 'Click a page to put it in place of page {n}, or drag it wherever you like.',
            },
            { n: selected + 1 },
          )}
        </p>
        <div class="filters" role="group" aria-label={t({ fr: 'Filtrer le catalogue', en: 'Filter the catalog' })}>
          {filters.map((f) => (
            <button key={f.id} type="button" class="filter" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <ul class="catalog">
          {pages.map((page) => (
            <li key={page.id}>
              <div
                role="button"
                tabIndex={0}
                class="catalog-item"
                title={t(page.summary)}
                draggable
                onDragStart={(e) => startDrag(e, { page: page.id })}
                onClick={() => onPage(page.id)}
                onKeyDown={(e) => {
                  if (e.key !== 'Enter' && e.key !== ' ') return
                  e.preventDefault()
                  onPage(page.id)
                }}
              >
                <CatalogPreview id={page.id} week={week} booklet={booklet} />
                <span>{t(page.name)}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}

const EMPTY = {}

function CatalogPreview({ id, week, booklet }: { id: string; week: Week; booklet: Booklet }) {
  const slot = useMemo(() => ({ page: id, values: EMPTY }), [id])
  return <PagePreview slot={slot} week={week} ink={booklet.ink} />
}
