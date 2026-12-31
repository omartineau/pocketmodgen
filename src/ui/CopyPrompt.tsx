import type { ComponentChildren } from 'preact'
import { useState } from 'preact/hooks'
import { copyText } from '../clipboard'
import { useT } from '../i18n'

interface Props {
  prompt: string
  /** Ce qu'il reste à faire une fois le prompt copié. */
  done: string
  /** Apparence du bouton, selon le fond. */
  button: string
  /** Autres actions, à côté du bouton de copie. */
  children?: ComponentChildren
}

/** Bouton de copie d'un prompt, avec son texte complet à déplier. */
export function CopyPrompt({ prompt, done, button, children }: Props) {
  const t = useT()
  // On retient le prompt copié : s'il change ensuite, le bouton redevient « Copier le prompt ».
  const [result, setResult] = useState<{ prompt: string; ok: boolean } | null>(null)
  const status = result?.prompt === prompt ? (result.ok ? 'copied' : 'failed') : 'idle'

  return (
    <div class="copy-prompt">
      <div class="copy-actions">
        <button type="button" class={button} onClick={async () => setResult({ prompt, ok: await copyText(prompt) })}>
          {status === 'copied' ? t({ fr: 'Prompt copié', en: 'Prompt copied' }) : t({ fr: 'Copier le prompt', en: 'Copy the prompt' })}
        </button>
        {children}
      </div>
      <p role="status" hidden={status === 'idle'}>
        {status === 'copied'
          ? done
          : t({ fr: 'La copie est bloquée par le navigateur : ouvre le prompt ci-dessous et copie-le à la main.', en: 'Your browser blocked the copy: open the prompt below and copy it by hand.' })}
      </p>
      <details>
        <summary>{t({ fr: 'Lire le prompt', en: 'Read the prompt' })}</summary>
        <pre>{prompt}</pre>
      </details>
    </div>
  )
}
