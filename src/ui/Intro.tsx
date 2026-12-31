import { useLayoutEffect, useRef } from 'preact/hooks'
import posterUrl from '../assets/pocketmod.jpg'
import videoUrl from '../assets/pocketmod.mp4'
import { LANG_NAMES, otherLang, useLang, useT, type Lang } from '../i18n'
import { NAME } from '../site'

const STORAGE_KEY = 'pocketmod-intro'

/** La présentation s'ouvre d'elle-même à la première visite seulement. */
export function introSeen(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null
  } catch {
    return false
  }
}

function markSeen() {
  try {
    localStorage.setItem(STORAGE_KEY, 'seen')
  } catch {
    // Stockage bloqué : la présentation reviendra à la prochaine visite.
  }
}

export function Intro({ onClose, onLang }: { onClose: () => void; onLang: (lang: Lang) => void }) {
  const t = useT()
  const other = otherLang(useLang())
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  useLayoutEffect(() => {
    dialog.current?.showModal()
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Lecture refusée par le navigateur : l'image d'attente et les commandes restent là.
      video.current?.play().catch(() => {})
    }
  }, [])

  const close = () => dialog.current?.close()

  return (
    <dialog
      ref={dialog}
      class="intro"
      aria-labelledby="intro-title"
      onClose={() => {
        markSeen()
        onClose()
      }}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <div class="intro-body">
        <div class="intro-head">
          <h2 id="intro-title">{t({ fr: 'C’est quoi, un pocketmod ?', en: 'What is a pocketmod?' })}</h2>
          <button type="button" class="icon" aria-label={t({ fr: 'Fermer', en: 'Close' })} onClick={close}>
            ×
          </button>
        </div>
        <video
          ref={video}
          src={videoUrl}
          poster={posterUrl}
          width={1280}
          height={720}
          muted
          loop
          playsInline
          controls
          aria-label={t({
            fr: 'Démonstration sans son : une feuille imprimée est pliée en huit, coupée au milieu, repliée en livret de 8 pages, puis glissée dans une poche.',
            en: 'Silent demonstration: a printed sheet is folded into eight, cut in the middle, folded into an 8-page booklet, then slipped into a pocket.',
          })}
        />
        <p>
          {t({
            fr: 'Un pocketmod est un mini-livret de 8 pages fait avec une seule feuille A4 : quelques plis, un coup de ciseaux, ni colle ni agrafe. Tu y notes ta semaine à la main, et il reste dans ta poche.',
            en: 'A pocketmod is a tiny 8-page booklet made from a single A4 sheet: a few folds, one cut, no glue, no staples. You plan your week in it by hand, and it stays in your pocket.',
          })}
        </p>
        <p>
          {t({
            fr: `${NAME} prépare la feuille : choisis un objectif, garde les pages qui te servent, imprime.`,
            en: `${NAME} prepares the sheet: pick a goal, keep the pages you need, print.`,
          })}
        </p>
        <div class="intro-actions">
          <button type="button" class="primary" autofocus onClick={close}>
            {t({ fr: 'Composer mon livret', en: 'Build my booklet' })}
          </button>
          <button type="button" class="quiet" lang={other} onClick={() => onLang(other)}>
            {LANG_NAMES[other]}
          </button>
        </div>
      </div>
    </dialog>
  )
}
