import type { ComponentChildren } from 'preact'
import { useLayoutEffect, useRef } from 'preact/hooks'
import { useT } from '../i18n'

/**
 * Fenêtre au-dessus de l'outil. Se ferme avec Échap, un clic à côté, la croix,
 * ou tout bouton placé dans un `<form method="dialog">`.
 */
export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ComponentChildren }) {
  const t = useT()
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => dialog.current?.showModal(), [])

  return (
    <dialog ref={dialog} class="modal" aria-labelledby="modal-title" onClose={onClose} onPointerDown={(e) => e.target === dialog.current && dialog.current?.close()}>
      <div class="modal-body">
        <form method="dialog" class="modal-head">
          <h2 id="modal-title">{title}</h2>
          <button class="icon" aria-label={t({ fr: 'Fermer', en: 'Close' })}>
            ×
          </button>
        </form>
        {children}
      </div>
    </dialog>
  )
}
