/** Glisser-déposer : on transporte soit un emplacement du livret, soit une page du catalogue. */
export type Dragged = { slot: number } | { page: string }

const PREFIX = 'pocketmod:'

export function startDrag(event: DragEvent, dragged: Dragged) {
  event.dataTransfer?.setData('text/plain', PREFIX + JSON.stringify(dragged))
}

export function readDrag(event: DragEvent): Dragged | null {
  const data = event.dataTransfer?.getData('text/plain') ?? ''
  return data.startsWith(PREFIX) ? (JSON.parse(data.slice(PREFIX.length)) as Dragged) : null
}
