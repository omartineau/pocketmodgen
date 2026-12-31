/**
 * Fabrique `src/assets/pocketmod.mp4` et son image d'attente. Voir README.md.
 *   node render.mjs            toute la vidéo
 *   node render.mjs 3 9.5 16   seulement ces instants, en PNG, pour régler la scène
 */
import { spawn, spawnSync } from 'node:child_process'
import { createReadStream, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '../..')
// Les dépendances peuvent vivre ailleurs : MODULES=/chemin/vers/node_modules
const MODULES = process.env.MODULES ?? join(HERE, 'node_modules')
const require = createRequire(join(MODULES, 'x.js'))
const { chromium } = require('playwright')
const ffmpeg = require('ffmpeg-static')
const FPS = 30
const WORKERS = Number(process.env.WORKERS ?? 6)
const SITE = process.env.SITE ?? 'https://omartineau.github.io/pocketmodgen/'

const work = mkdtempSync(join(tmpdir(), 'pocketmod-video-'))
const out = process.env.OUT ?? join(ROOT, 'src/assets')
mkdirSync(join(work, 'pages'))
mkdirSync(out, { recursive: true })

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.ttf': 'font/ttf' }
const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname)
  const file = path.startsWith('/three/')
    ? join(MODULES, path)
    : path.startsWith('/fonts/')
      ? join(ROOT, 'src', path)
      : path.startsWith('/pages/')
        ? join(work, path)
        : join(HERE, path)
  if (!existsSync(file) || !statSync(file).isFile()) return response.writeHead(404).end()
  response.setHeader('content-type', TYPES[extname(file)] ?? 'application/octet-stream')
  createReadStream(file).pipe(response)
})
await new Promise((ready) => server.listen(0, '127.0.0.1', ready))
const base = `http://127.0.0.1:${server.address().port}`

const launch = () =>
  chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })

/** Les vraies pages de l'outil, en anglais, à 10 pixels par millimètre. */
async function capturePages() {
  const text = (values) => values.join('\n')
  const slots = [
    { page: 'couverture', values: { intention: 'Finish the proposal, and sleep more' } },
    { page: 'objectifs', values: { objectifs: text(['Send the proposal', 'Run twice', 'Call Grandma']) } },
    { page: 'semaine', values: {} },
    { page: 'taches', values: { elements: text(['Book the train', 'Water the plants', 'Fix the bike', 'Post the parcel', 'Buy a birthday gift']) } },
    { page: 'habitudes', values: { habitudes: text(['Move for 30 min', 'Read 10 pages', 'In bed by 11']) } },
    { page: 'notes-lignes', values: {} },
    { page: 'bilan', values: {} },
    { page: 'calendrier', values: {} },
  ]
  const hash = Buffer.from(JSON.stringify({ goal: 'semaine', ink: 'bleu', marks: true, slots })).toString('base64url')
  const browser = await launch()
  const page = await browser.newPage({ locale: 'en-US', viewport: { width: 1440, height: 1000 } })
  await page.addInitScript(() => localStorage.setItem('pocketmod-intro', 'seen'))
  await page.goto(`${SITE}#livret=${hash}`)
  await page.waitForSelector('.board-page')
  const drawings = await page.locator('.board-page').evaluateAll((elements) => elements.map((e) => [e.ariaLabel.match(/\d/)[0], e.querySelector('svg').outerHTML]))
  await page.setViewportSize({ width: 743, height: 1050 })
  for (const [number, svg] of drawings) {
    await page.evaluate((html) => {
      document.body.innerHTML = html
      document.body.firstElementChild.style.cssText = 'position:fixed;inset:0;width:743px;height:1050px;background:#fff'
    }, svg)
    await page.screenshot({ path: join(work, 'pages', `${number}.png`) })
  }
  await browser.close()
}

async function openScene() {
  const browser = await launch()
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  page.on('pageerror', (error) => console.error('Erreur de scène :', error.message))
  await page.goto(`${base}/scene.html`)
  await page.waitForFunction(() => window.renderAt)
  return { browser, page }
}

async function shoot(page, t, path, options) {
  await page.evaluate((time) => window.renderAt(time), t)
  await page.screenshot({ path, ...options })
}

await capturePages()
const stills = process.argv.slice(2).map(Number)
if (stills.length) {
  await Promise.all(
    Array.from({ length: Math.min(WORKERS, stills.length) }, async (_, worker) => {
      const { browser, page } = await openScene()
      for (let i = worker; i < stills.length; i += WORKERS) await shoot(page, stills[i], join(out, `still-${String(stills[i]).padStart(5, '0')}.png`))
      await browser.close()
    }),
  )
} else {
  const { browser, page } = await openScene()
  const frames = Math.round((await page.evaluate(() => window.DURATION)) * FPS)
  await browser.close()
  let next = 0
  await Promise.all(
    Array.from({ length: WORKERS }, async () => {
      const { browser, page } = await openScene()
      while (next < frames) {
        const frame = next++
        await shoot(page, frame / FPS, join(work, `${String(frame).padStart(5, '0')}.jpg`), { type: 'jpeg', quality: 96 })
      }
      await browser.close()
    }),
  )
  const encode = spawn(ffmpeg, [
    '-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(work, '%05d.jpg'),
    '-c:v', 'libx264', '-preset', 'slower', '-tune', 'animation', '-crf', '29', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(out, 'pocketmod.mp4'),
  ], { stdio: 'inherit' })
  await new Promise((done, fail) => encode.on('exit', (code) => (code ? fail(new Error(`ffmpeg : ${code}`)) : done())))
  // Image d'attente : le livret ouvert.
  spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', join(work, String(Math.round(22.6 * FPS)).padStart(5, '0') + '.jpg'), '-q:v', '4', join(out, 'pocketmod.jpg')], { stdio: 'inherit' })
  console.log(`${frames} images, ${(readFileSync(join(out, 'pocketmod.mp4')).length / 1e6).toFixed(1)} Mo`)
}
server.close()
rmSync(work, { recursive: true })
