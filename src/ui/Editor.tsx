import { SLOT_COUNT, type Slot } from '../booklet'
import { findPage } from '../catalog'
import { useT, type Translate } from '../i18n'
import type { InkId } from '../ink'
import { resolveValues, toList, type Field } from '../page'
import { PagePreview } from '../Sheet'
import type { Week } from '../week'

interface Props {
  slot: Slot
  index: number
  week: Week
  ink: InkId
  onEdit: (slot: Slot, field: string) => void
  onMove: (by: -1 | 1) => void
}

function position(index: number, t: Translate): string {
  if (index === 0) return t({ fr: 'Couverture', en: 'Front cover' })
  if (index === SLOT_COUNT - 1) return t({ fr: 'Dos', en: 'Back cover' })
  return `Page ${index + 1}`
}

export function Editor({ slot, index, week, ink, onEdit, onMove }: Props) {
  const t = useT()
  const page = findPage(slot.page)
  if (!page) return null
  const values = resolveValues(page, slot.values, t)
  return (
    <aside class="editor">
      <p class="position">{position(index, t)}</p>
      <h2>{t(page.name)}</h2>
      <p class="hint">{t(page.summary)}</p>
      <div class="paper large">
        <PagePreview slot={slot} week={week} ink={ink} />
      </div>
      {page.fields?.map((field) => (
        <FieldInput
          key={field.key}
          field={field}
          value={values[field.key]}
          onChange={(value) => onEdit({ ...slot, values: { ...slot.values, [field.key]: value } }, field.key)}
        />
      ))}
      <div class="move">
        <button type="button" class="secondary" disabled={index === 0} onClick={() => onMove(-1)}>
          {t({ fr: 'Avancer d’une page', en: 'Move one page earlier' })}
        </button>
        <button type="button" class="secondary" disabled={index === SLOT_COUNT - 1} onClick={() => onMove(1)}>
          {t({ fr: 'Reculer d’une page', en: 'Move one page later' })}
        </button>
      </div>
    </aside>
  )
}

function FieldInput({ field, value, onChange }: { field: Field; value: string; onChange: (value: string) => void }) {
  const t = useT()
  if (field.kind === 'choice') {
    return (
      <label class="field">
        <span>{t(field.label)}</span>
        <select value={value} onChange={(e) => onChange(e.currentTarget.value)}>
          {field.options.map((o) => (
            <option key={o.value} value={o.value}>
              {t(o.label)}
            </option>
          ))}
        </select>
      </label>
    )
  }
  if (field.kind === 'list') {
    const extra = toList(value).length - field.max
    return (
      <label class="field">
        <span>{t(field.label)}</span>
        <textarea rows={Math.min(field.max, 6)} value={value} placeholder={field.placeholder && t(field.placeholder)} onInput={(e) => onChange(e.currentTarget.value)} />
        {extra > 0 && (
          <span class="warning">
            {t({
              fr: `La page a ${field.max} lignes : ${extra === 1 ? 'la dernière ne sera pas imprimée' : `les ${extra} dernières ne seront pas imprimées`}.`,
              en: `This page has ${field.max} lines: the last ${extra === 1 ? 'one' : extra} will not be printed.`,
            })}
          </span>
        )}
      </label>
    )
  }
  return (
    <label class="field">
      <span>{t(field.label)}</span>
      <input type="text" value={value} placeholder={field.placeholder && t(field.placeholder)} onInput={(e) => onChange(e.currentTarget.value)} />
    </label>
  )
}
