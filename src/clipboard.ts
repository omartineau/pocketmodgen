/** Copie un texte. Renvoie `false` si le navigateur refuse. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // `navigator.clipboard` n'existe pas hors HTTPS : on passe par une zone de texte cachée.
    const area = document.createElement('textarea')
    area.value = text
    area.style.cssText = 'position:fixed;opacity:0'
    // Une fenêtre ouverte bloque la sélection hors d'elle-même.
    ;(document.querySelector('dialog[open]') ?? document.body).append(area)
    area.select()
    const copied = document.execCommand('copy')
    area.remove()
    return copied
  }
}
