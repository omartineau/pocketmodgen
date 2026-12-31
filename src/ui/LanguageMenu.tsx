import { LANG_NAMES, LANGS, useLang, useT, type Lang } from '../i18n'

export function LanguageMenu({ onLang }: { onLang: (lang: Lang) => void }) {
  const t = useT()
  const lang = useLang()
  return (
    <select class="language" aria-label={t({ fr: 'Langue', en: 'Language' })} value={lang} onChange={(e) => onLang(e.currentTarget.value as Lang)}>
      {LANGS.map((id) => (
        <option key={id} value={id} lang={id}>
          {LANG_NAMES[id]}
        </option>
      ))}
    </select>
  )
}
