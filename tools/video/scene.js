/**
 * Démonstration animée d'un pocketmod. `window.renderAt(t)` dessine l'instant `t` (en secondes) :
 * le rendu ne dépend que de `t`, donc on peut calculer les images dans le désordre et en parallèle.
 *
 * Unité : le millimètre. Repère de la feuille posée à plat : x vers la droite, y vers le fond de la table,
 * z vers le haut, côté imprimé. L'origine est au centre, sur le pli où commence le haut de toutes les pages.
 */
import * as THREE from 'three'

const W = 297 / 4
const H = 105
const SEGMENTS = 14
const { cos, sin, PI, min, max } = Math
const rad = (degrees) => (degrees * PI) / 180
const mix = (a, b, k) => a + (b - a) * k
const clamp = (x) => min(1, max(0, x))
/** Progression douce de 0 à 1 entre deux instants. */
const ease = (t, from, to) => {
  const k = clamp((t - from) / (to - from))
  return k * k * k * (k * (k * 6 - 15) + 10)
}

// ---------- Déroulé ----------

export const DURATION = 33
const CAPTIONS = [
  [0.2, 3.4, 'A pocketmod starts with one sheet of paper'],
  [3.6, 7.3, 'Fold it into eight, then open it'],
  [7.5, 12.1, 'Fold it in half and cut to the next crease'],
  [12.3, 14.7, 'Fold it lengthwise'],
  [14.9, 17.7, 'Push both ends together'],
  [17.9, 20.9, 'Wrap the pages around'],
  [21.1, 27.5, 'Eight pages. No glue, no staples.'],
  [27.8, 30.6, 'It fits in your pocket'],
  [30.8, 33, 'One sheet, one week, one pocket'],
]

/** Position de chaque page : rangée 0 au fond (tête en bas), rangée 1 devant (à l'endroit). */
const PAGES = [
  [7, 6, 5, 4],
  [8, 1, 2, 3],
]

/** Feuillets du livret, du premier au dernier : avant, droite, arrière, gauche de la croix. */
const LEAF_OF = { 1: 0, 2: 0, 3: 1, 4: 1, 5: 2, 6: 2, 7: 3, 8: 3 }
const CROSS_ANGLE = [90, 0, -90, -180].map(rad)
const FACE = 0.22
const LEAF_GAP = 0.7

function shape(t) {
  // La feuille se plie en toit : un peu pour marquer le pli, puis jusqu'à tenir debout.
  const tent = rad(38) * (ease(t, 3.6, 4.5) - ease(t, 4.6, 5.4)) + (PI / 2) * ease(t, 12.4, 14.4)
  const zigzag = rad(42) * (ease(t, 5.4, 6.3) - ease(t, 6.4, 7.2))
  const half = rad(179) * (ease(t, 7.5, 8.7) - ease(t, 10.9, 12))
  const cut = clamp((t - 9) / 1.4)
  const push = ease(t, 15, 17.4)
  const wrap = ease(t, 17.9, 19.6)
  const flips = [
    ease(t, 21.3, 22.2) - ease(t, 26.6, 27.4),
    ease(t, 23.1, 24) - ease(t, 26.5, 27.3),
    ease(t, 24.9, 25.8) - ease(t, 26.4, 27.2),
    0,
  ]
  return { tent, zigzag, half, cut, push, wrap, flips }
}

/** Point d'un panneau : `u` traverse la colonne de gauche à droite, `v` va du pli central au bord extérieur. */
function point(s, column, row, u, v, out) {
  const page = PAGES[row][column]
  if (s.push > 0) return bookletPoint(s, page, column, row, u, v, out)

  let x = (column + u - 2) * W
  // La fente : visible seulement là où les ciseaux sont passés.
  const slit = Math.abs(x) <= W * s.cut + 0.01 && s.cut > 0 && (column === 1 || column === 2) ? 1.4 : 0
  const reach = slit + v * (H - slit)
  let y = row === 0 ? reach : -reach
  let z = 0

  y = y * cos(s.tent) + (row === 0 ? FACE : -FACE) * sin(s.tent)
  z -= reach * sin(s.tent)

  if (s.zigzag > 0) {
    const along = column + u
    z -= Math.abs(((along + 2) % 2) - 0) <= 1 ? (along % 2) * W * sin(s.zigzag) : (2 - (along % 2)) * W * sin(s.zigzag)
    x *= cos(s.zigzag)
  }
  if (s.half > 0 && column > 1) {
    const distance = x
    x = distance * cos(s.half)
    z += distance * sin(s.half) + 0.5 * (s.half / PI)
  }
  return out.set(x, y, z)
}

/** Le livret debout : `depth` va vers le spectateur, la hauteur descend du pli (0) au bas des pages (-H). */
function bookletPoint(s, page, column, row, u, v, out) {
  const stand = (x, depth) => out.set(x, -depth, -v * H)
  const leaf = LEAF_OF[page]
  const side = page % 2 ? 1 : -1
  if (s.push < 1) {
    // Vue de dessus : les bouts avancent, la fente s'ouvre en losange puis se referme en croix.
    const angle = s.push * (PI / 2)
    const a = W * cos(angle)
    const b = W * sin(angle)
    const front = row === 1 ? 1 : -1
    if (column === 0) return stand(-a - W * (1 - u), front * FACE)
    if (column === 3) return stand(a + W * u, front * FACE)
    const outward = column === 1 ? u : 1 - u
    const sign = column === 1 ? -1 : 1
    return stand(sign * (a * (1 - outward) + FACE * s.push), front * (b * outward + FACE * (1 - s.push)))
  }
  const distance = (column === 1 || column === 3 ? u : 1 - u) * W
  const flip = s.flips[leaf]
  const theta = CROSS_ANGLE[leaf] * (1 - s.wrap) + PI * flip
  // La page se courbe pendant qu'on la tourne : le bord libre est en retard sur la reliure.
  const lag = (-1.1 * sin(PI * flip)) / W
  let x, z
  if (Math.abs(lag) > 1e-5) {
    const start = theta + (1.1 * sin(PI * flip)) / 2.4
    x = (sin(start + lag * distance) - sin(start)) / lag
    z = (cos(start) - cos(start + lag * distance)) / lag
  } else {
    x = cos(theta) * distance
    z = sin(theta) * distance
  }
  const tangent = theta + lag * (distance - W / 2)
  const stack = -s.wrap * mix(leaf, 4 - leaf, flip) * LEAF_GAP
  return stand(x - sin(tangent) * side * FACE, z + cos(tangent) * side * FACE + stack)
}

// ---------- Décor ----------

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
renderer.setSize(1280, 720)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
document.body.prepend(renderer.domElement)

const scene = new THREE.Scene()
scene.background = new THREE.Color('#14594a')
const camera = new THREE.PerspectiveCamera(28, 1280 / 720, 10, 4000)
scene.add(new THREE.HemisphereLight('#ffffff', '#dfe9e5', 1.7))
const sun = new THREE.DirectionalLight('#ffffff', 1.55)
sun.position.set(-200, 470, 290)
sun.castShadow = true
sun.shadow.mapSize.set(2048, 2048)
Object.assign(sun.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 50, far: 1200 })
sun.shadow.radius = 5
sun.shadow.bias = -0.0006
sun.shadow.normalBias = 0.6
scene.add(sun)

function canvasTexture(width, height, draw) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height })
  draw(canvas.getContext('2d'), width, height)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

const mat = new THREE.Mesh(
  new THREE.PlaneGeometry(1600, 1600),
  new THREE.MeshLambertMaterial({
    map: canvasTexture(4096, 4096, (g, size) => {
      g.fillStyle = '#17614f'
      g.fillRect(0, 0, size, size)
      const px = size / 1600
      for (let mm = 0; mm <= 1600; mm += 10) {
        const strong = mm % 50 === 0
        g.fillStyle = strong ? 'rgb(214 242 231 / 0.32)' : 'rgb(214 242 231 / 0.13)'
        const thickness = strong ? 2.4 : 1.6
        g.fillRect(mm * px, 0, thickness, size)
        g.fillRect(0, mm * px, size, thickness)
      }
    }),
  }),
)
mat.rotation.x = -PI / 2
mat.receiveShadow = true
scene.add(mat)

// ---------- Papier ----------

const paper = new THREE.Group()
scene.add(paper)

const creases = canvasTexture(371, 525, (g, w, h) => {
  g.fillStyle = '#fdfdfb'
  g.fillRect(0, 0, w, h)
  g.strokeStyle = '#93a69d'
  g.lineWidth = 2.5
  g.setLineDash([9, 8])
  g.strokeRect(0, 0, w, h)
})

async function pageTexture(number) {
  const image = new Image()
  image.src = `/pages/${number}.png`
  await image.decode()
  return canvasTexture(image.width, image.height, (g, w, h) => {
    g.fillStyle = '#ffffff'
    g.fillRect(0, 0, w, h)
    g.drawImage(image, 0, 0)
    g.scale(w / W, h / H)
    penMarks(number, g)
  })
}

/** Quelques traces de stylo, pour montrer un livret qui sert. */
function penMarks(number, g) {
  g.strokeStyle = g.fillStyle = '#1b1b22'
  g.lineCap = g.lineJoin = 'round'
  if (number === 4) {
    g.lineWidth = 0.75
    for (const row of [0, 1, 3]) {
      const y = 23.5 + row * 6.8
      g.beginPath()
      g.moveTo(6.5, y - 2.4)
      g.lineTo(7.7, y - 1)
      g.lineTo(10.6, y - 5.2)
      g.stroke()
    }
  }
  if (number === 5) {
    const done = ['1101100', '1110110', '0111000']
    done.forEach((days, row) =>
      [...days].forEach((on, day) => {
        if (on === '0') return
        g.beginPath()
        g.arc(35.75 + day * 5, 21 + ((row + 1) * 78) / 9 - 3.6, 1.55, 0, 2 * PI)
        g.fill()
      }),
    )
  }
}

const panels = []
for (const row of [0, 1])
  for (const column of [0, 1, 2, 3]) {
    const geometry = new THREE.BufferGeometry()
    const count = (SEGMENTS + 1) * 2
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
    const uv = new Float32Array(count * 2)
    const index = []
    for (let i = 0; i <= SEGMENTS; i++) {
      const u = i / SEGMENTS
      for (const v of [0, 1]) uv.set([row === 1 ? u : 1 - u, 1 - v], (i * 2 + v) * 2)
      if (i === SEGMENTS) continue
      const [a, b, c, d] = [i * 2, i * 2 + 2, i * 2 + 3, i * 2 + 1]
      index.push(...(row === 0 ? [a, b, c, a, c, d] : [a, c, b, a, d, c]))
    }
    geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    geometry.setIndex(index)
    const print = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ map: await pageTexture(PAGES[row][column]) }))
    const blank = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ map: creases, side: THREE.BackSide }))
    for (const mesh of [print, blank]) {
      mesh.castShadow = mesh.receiveShadow = true
      mesh.frustumCulled = false
      paper.add(mesh)
    }
    panels.push({ geometry, row, column })
  }

// ---------- Ciseaux ----------

const scissors = new THREE.Group()
const blades = [1, -1].map((side) => {
  const blade = new THREE.Group()
  const steel = new THREE.Shape()
  steel.moveTo(-74, 0)
  steel.quadraticCurveTo(-40, 7 * side, 6, 6 * side)
  steel.lineTo(40, -9 * side)
  steel.lineTo(38, -14 * side)
  steel.lineTo(0, -2.5 * side)
  steel.closePath()
  const extrude = { depth: 1.6, bevelEnabled: false }
  const metal = new THREE.Mesh(new THREE.ExtrudeGeometry(steel, extrude), new THREE.MeshLambertMaterial({ color: '#c9d2d6', side: THREE.DoubleSide }))
  const ring = new THREE.Mesh(new THREE.TorusGeometry(14, 4, 12, 40), new THREE.MeshLambertMaterial({ color: '#ffc928' }))
  ring.scale.set(1.3, 1, 1)
  ring.position.set(54, -21 * side, 1)
  blade.add(metal, ring)
  blade.position.z = side * 1.2
  blade.children.forEach((m) => (m.castShadow = true))
  scissors.add(blade)
  return blade
})
const screw = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 6, 24), new THREE.MeshLambertMaterial({ color: '#8c989d' }))
screw.rotation.x = PI / 2
scissors.add(screw)
scissors.rotation.x = -PI / 2
scene.add(scissors)

// ---------- Jean ----------

const denim = (g, w, h, base) => {
  g.fillStyle = base
  g.fillRect(0, 0, w, h)
  // Bruit déterministe : chaque image de la vidéo doit retrouver le même tissu.
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  g.lineWidth = 1.3
  for (let i = 0; i < (w * h) / 55; i++) {
    const [x, y] = [random() * w, random() * h]
    g.strokeStyle = random() > 0.5 ? 'rgb(255 255 255 / 0.10)' : 'rgb(5 12 40 / 0.16)'
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(x + 5, y - 7)
    g.stroke()
  }
}
const stitches = (g, path) => {
  g.strokeStyle = '#e9a13b'
  g.lineWidth = 5
  g.lineCap = 'round'
  g.setLineDash([15, 11])
  path()
  g.stroke()
  g.setLineDash([])
}
const jeans = new THREE.Group()
const cloth = new THREE.Mesh(
  new THREE.PlaneGeometry(900, 620),
  new THREE.MeshLambertMaterial({ map: canvasTexture(2250, 1550, (g, w, h) => denim(g, w, h, '#34507f')) }),
)
const POCKET = { width: 124, height: 120 }
const outline = [
  [0, 0],
  [1, 0],
  [1, 0.8],
  [0.5, 1],
  [0, 0.8],
]
const pocketShape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2((x - 0.5) * POCKET.width, -y * POCKET.height)))
const pocketGeometry = new THREE.ShapeGeometry(pocketShape)
{
  const { position, uv } = pocketGeometry.attributes
  for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / POCKET.width + 0.5, 1 + position.getY(i) / POCKET.height)
}
const pocket = new THREE.Mesh(
  pocketGeometry,
  new THREE.MeshLambertMaterial({
    map: canvasTexture(1024, 991, (g, w, h) => {
      denim(g, w, h, '#3b5a8d')
      for (const y of [30, 104])
        stitches(g, () => {
          g.beginPath()
          g.moveTo(26, y)
          g.lineTo(w - 26, y)
        })
      for (const inset of [26, 48])
        stitches(g, () => {
          g.beginPath()
          g.moveTo(inset, 20)
          g.lineTo(inset, h * 0.8 - inset * 0.45)
          g.lineTo(w / 2, h - inset * 1.1)
          g.lineTo(w - inset, h * 0.8 - inset * 0.45)
          g.lineTo(w - inset, 20)
        })
    }),
  }),
)
pocket.position.z = 9
pocket.castShadow = true
for (const mesh of [cloth, pocket]) mesh.receiveShadow = true
jeans.add(cloth, pocket)
jeans.rotation.x = -PI / 2
scene.add(jeans)

// ---------- Image ----------

/** Clés de caméra : instant, hauteur en degrés, côté en degrés, distance, point visé [x, y, z]. */
const CAMERA = [
  [0, 66, 0, 690, [0, 0, 26]],
  [3.4, 62, 0, 620, [0, 0, 22]],
  [7.4, 62, 0, 640, [0, 14, 14]],
  [12.2, 60, 0, 640, [0, 14, 14]],
  [14.6, 34, -14, 640, [0, 36, 0]],
  [17.2, 47, -20, 500, [0, 32, 0]],
  [19.4, 44, -8, 440, [0, 34, 0]],
  [21, 64, 0, 370, [0, 6, -32]],
  [27.4, 64, 0, 370, [0, 6, -32]],
  [28.6, 72, 0, 660, [0, 0, 22]],
  [33, 74, 0, 540, [0, 0, 30]],
]

function placeCamera(t) {
  let i = 0
  while (i < CAMERA.length - 2 && t >= CAMERA[i + 1][0]) i++
  const [from, to] = [CAMERA[i], CAMERA[i + 1]]
  const k = ease(t, from[0], to[0])
  const [elevation, side, distance] = [1, 2, 3].map((n) => mix(from[n], to[n], k))
  const target = new THREE.Vector3(...from[4]).lerp(new THREE.Vector3(...to[4]), k)
  const [e, a] = [rad(elevation), rad(side)]
  camera.position.set(cos(e) * sin(a), sin(e), cos(e) * cos(a)).multiplyScalar(distance).add(target)
  camera.lookAt(target)
}

const probe = new THREE.Vector3()

function render(t) {
  const s = shape(t)
  // Le livret fini, debout, se couche sur le dos pour montrer sa couverture.
  const lay = ease(t, 19.7, 20.8)
  paper.rotation.x = -(PI / 2) * (1 + lay)
  paper.rotation.z = rad(-7) * (1 - ease(t, 0, 2.2))

  let lowest = Infinity
  for (const { geometry, row, column } of panels) {
    const { position } = geometry.attributes
    for (let i = 0; i <= SEGMENTS; i++)
      for (const v of [0, 1]) {
        point(s, column, row, i / SEGMENTS, v, probe)
        position.setXYZ(i * 2 + v, probe.x, probe.y, probe.z)
        lowest = min(lowest, probe.y * cos(paper.rotation.x) - probe.z * sin(paper.rotation.x))
      }
    position.needsUpdate = true
    geometry.computeVertexNormals()
  }

  // Le livret fermé est centré ; ouvert, c'est la reliure qui l'est.
  const closed = s.wrap * (1 - max(...s.flips))
  const slide = ease(t, 28.9, 30.3)
  const lift = ease(t, 27.5, 28.2)
  paper.position.set((-W / 2) * closed, 0.4 - lowest + 60 * (1 - ease(t, 0, 1.4)) + 5 * lift, -H * lay - 12 * lift + slide * 80)

  const cutting = t > 8.4 && t < 11.2
  scissors.visible = cutting
  if (cutting) {
    const arrive = ease(t, 8.4, 9)
    const leave = ease(t, 10.5, 11.1)
    scissors.position.set(mix(330, 66, arrive) - W * s.cut + 330 * leave, 9, 0)
    const open = rad(9 + 8 * cos((t - 9) * 2 * PI * 2.2) * (s.cut > 0 && s.cut < 1 ? 1 : 0.4))
    blades[0].rotation.z = open
    blades[1].rotation.z = -open
  }

  jeans.visible = t > 27.3
  jeans.position.set(0, 1, mix(640, 0, ease(t, 27.4, 28.5)))

  placeCamera(t)
  renderer.render(scene, camera)

  const caption = CAPTIONS.find(([from, to]) => t >= from - 0.25 && t < to + 0.25)
  const element = document.getElementById('caption')
  element.textContent = caption?.[2] ?? ''
  if (caption) element.style.opacity = min(clamp((t - caption[0] + 0.25) / 0.35), clamp((caption[1] + 0.25 - t) / 0.25))
}

await document.fonts.load('46px Display')
window.DURATION = DURATION
window.renderAt = render
