import { fontFiles, FONTS, type FontId } from './fonts'

async function toBase64(url: string): Promise<string> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Police introuvable : ${url}`)
  const bytes = new Uint8Array(await response.arrayBuffer())
  let binary = ''
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192))
  return btoa(binary)
}

/** Convertit une feuille affichée, dessinée en millimètres, en PDF vectoriel, dans le navigateur. */
export async function buildPdf(sheet: SVGSVGElement, title: string): Promise<Blob> {
  // Chargées à la demande : ces bibliothèques pèsent plus lourd que le reste de l'application.
  const [{ jsPDF }, { svg2pdf }] = await Promise.all([import('jspdf'), import('svg2pdf.js')])
  const { width, height } = sheet.viewBox.baseVal
  const doc = new jsPDF({ orientation: width > height ? 'landscape' : 'portrait', unit: 'mm', format: 'a4', compress: true })
  doc.setProperties({ title })
  for (const [id, url] of Object.entries(fontFiles())) {
    const { family } = FONTS[id as FontId]
    doc.addFileToVFS(`${family}.ttf`, await toBase64(url))
    doc.addFont(`${family}.ttf`, family, 'normal')
  }
  await svg2pdf(sheet, doc, { x: 0, y: 0, width, height })
  return doc.output('blob')
}

export function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
