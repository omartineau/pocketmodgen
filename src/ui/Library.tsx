import { useMemo, useState } from 'preact/hooks'
import type { Booklet } from '../booklet'
import { CATALOG } from '../catalog'
import { findGoal, GOALS, type Goal } from '../goals'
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
}

export function Library({ booklet, week, selected, onGoal, onPage }: Props) {
  const goal = findGoal(booklet.goal)
  const [filter, setFilter] = useState<Filter>(goal ? 'suggested' : 'all')

  const pages = useMemo(() => {
    if (filter === 'all' || (filter === 'suggested' && !goal)) return CATALOG
    if (filter !== 'suggested') return CATALOG.filter((p) => p.category === filter)
    const ids = new Set([...goal!.suggestions, ...goal!.pages.map((p) => (typeof p === 'string' ? p : p[0]))])
    return CATALOG.filter((p) => ids.has(p.id))
  }, [filter, goal])

  const filters: { id: Filter; label: string }[] = [
    ...(goal ? [{ id: 'suggested' as const, label: 'Conseillées' }] : []),
    { id: 'all', label: 'Toutes' },
    ...CATEGORIES.map((c) => ({ id: c, label: c })),
  ]

  return (
    <aside class="library">
      <section>
        <h2>Mon objectif</h2>
        <div class="goals">
          {GOALS.map((g) => (
            <button
              key={g.id}
              type="button"
              class="goal"
              aria-pressed={g.id === booklet.goal}
              title={g.summary}
              onClick={() => {
                onGoal(g)
                setFilter('suggested')
              }}
            >
              {g.name}
            </button>
          ))}
        </div>
        {goal && <p class="hint">{goal.summary}</p>}
      </section>

      <section>
        <h2>Catalogue</h2>
        <p class="hint">Clique sur une page pour la mettre à la place de la page {selected + 1}, ou glisse-la où tu veux.</p>
        <div class="filters" role="group" aria-label="Filtrer le catalogue">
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
                title={page.summary}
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
                <span>{page.name}</span>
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
