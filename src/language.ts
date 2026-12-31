import { useCallback, useEffect, useRef, useState } from 'preact/hooks'
import { loadFonts } from './fonts'
import { loadTexts, preferredLang, rememberLang, type Lang } from './i18n'

/** Charge ce qu'il faut pour afficher une langue : ses textes et ses polices. */
export const prepareLang = (lang: Lang) => Promise.all([loadTexts(lang), loadFonts(lang)])

/** Suit la langue du navigateur, sauf si l'utilisateur en a choisi une dans le menu. */
export function useLangSetting(initial: Lang, onError: () => void): [Lang, (lang: Lang) => void] {
  const [lang, setLang] = useState(initial)
  const wanted = useRef(initial)

  const show = useCallback(
    async (next: Lang) => {
      wanted.current = next
      try {
        await prepareLang(next)
        // Un autre choix a pu être fait pendant le chargement.
        if (wanted.current === next) setLang(next)
      } catch (error) {
        console.error(error)
        onError()
      }
    },
    [onError],
  )

  useEffect(() => {
    const update = () => show(preferredLang())
    window.addEventListener('languagechange', update)
    return () => window.removeEventListener('languagechange', update)
  }, [show])

  const choose = useCallback(
    (next: Lang) => {
      rememberLang(next)
      show(next)
    },
    [show],
  )
  return [lang, choose]
}
