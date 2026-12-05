/* Khyar · Zaisan — interactive villa concept demo.
   One stage, five scenes (overview, two floor cutaways, rooftop, arrival).
   Every scene is a 16:9 render; hotspots are placed in image coordinates and
   the canvas is scaled to cover the screen, so the dots stay glued to the rooms. */

const IMG_RATIO = 2400 / 1357
const M2_TO_FT2 = 10.7639
const DRAWER_W = 400

/* ---------- Content ---------- */

const T = {
  mn: {
    brand: 'ХЯР', brandSub: 'Зайсан · Улаанбаатар', contact: 'Холбогдох',
    tabResidence: 'Байшин', tabRooftop: 'Дээвэр', tabArrival: 'Угтах хэсэг',
    floorRoof: 'Дээвэр', floorUpper: '2-р давхар', floorMain: '1-р давхар',
    introKicker: 'Ганц айлын вилла · Зайсангийн энгэр',
    introTitle: 'Хяр',
    introLead: 'Богд уулын хярд, хотын гэрлийн дээр орших гурван түвшинтэй вилла. Давхар бүрээр нь орж, өрөө бүрийг дотроос нь үзээрэй.',
    introCta: 'Байшинг үзэх', introPlace: 'Зайсан, Хан-Уул дүүрэг',
    statBeds: 'унтлагын өрөө', statArea: 'нийт талбай', statLand: 'газар', statLevels: 'түвшин + дээвэр',
    rooms: 'Өрөөнүүд', back: '← Өрөөнүүд', walk: 'Дотогш орох', walkZoom: 'Ойртуулж үзэх', book: 'Үзлэг товлох',
    clickOpen: 'Дарж нээнэ', close: 'Хаах',
    scene_main: '1-р давхар · Амьдрах хэсэг', scene_upper: '2-р давхар · Унтлагын хэсэг',
    scene_rooftop: 'Дээврийн дэнж', scene_arrival: 'Угтах хэсэг',
    modalTitle: 'Үзлэг товлох', modalSubRoom: 'Сонирхсон хэсэг:', modalSubNone: 'Бид тантай холбогдож цаг товлоно.',
    fName: 'Нэр', fPhone: 'Утас', fNote: 'Нэмэлт мэдээлэл', fSend: 'Хүсэлт илгээх',
    fDone: 'Баярлалаа! Энэ бол демо тул хүсэлт хаашаа ч илгээгдээгүй.',
    fDemo: 'Демо сайт: энэ форм мэдээлэл хадгалахгүй, илгээхгүй.',
    demoNote: 'Концепт демо · Зохиомол төсөл · Lhagva Studio',
    unit: 'м²',
    specArea: 'Талбай', specLevel: 'Түвшин', lv_main: '1-р давхар', lv_upper: '2-р давхар', lv_rooftop: 'Дээвэр', lv_arrival: 'Гадна талбай',
  },
  en: {
    brand: 'KHYAR', brandSub: 'Zaisan · Ulaanbaatar', contact: 'Contact',
    tabResidence: 'Residence', tabRooftop: 'Rooftop', tabArrival: 'Arrival',
    floorRoof: 'Roof', floorUpper: 'Upper', floorMain: 'Main',
    introKicker: 'Single residence · Zaisan ridge',
    introTitle: 'Khyar',
    introLead: 'A three-level villa on the Bogd Khan ridge, above the lights of the city. Step through it floor by floor and look inside every room.',
    introCta: 'Explore the residence', introPlace: 'Zaisan, Khan-Uul district',
    statBeds: 'bedrooms', statArea: 'total interior', statLand: 'plot', statLevels: 'levels + rooftop',
    rooms: 'Rooms', back: '← Room list', walk: 'Walk inside', walkZoom: 'Take a closer look', book: 'Book a viewing',
    clickOpen: 'Click to open', close: 'Close',
    scene_main: 'Main floor · Living', scene_upper: 'Upper floor · Bedrooms',
    scene_rooftop: 'Rooftop terrace', scene_arrival: 'Arrival',
    modalTitle: 'Book a viewing', modalSubRoom: 'You are asking about:', modalSubNone: 'We will call you back to agree a time.',
    fName: 'Name', fPhone: 'Phone', fNote: 'Anything we should know', fSend: 'Send request',
    fDone: 'Thank you! This is a demo, so the request was not sent anywhere.',
    fDemo: 'Demo site: this form does not store or send anything.',
    demoNote: 'Concept demo · Fictional property · Lhagva Studio',
    unit: 'sq ft',
    specArea: 'Size', specLevel: 'Level', lv_main: 'Main floor', lv_upper: 'Upper floor', lv_rooftop: 'Rooftop', lv_arrival: 'Arrival court',
  },
}

// x / y are fractions of the scene image. `photo` is a dedicated interior
// render; rooms without one zoom into the scene itself.
const SCENES = {
  overview: { img: 'hero', focus: 0.42, spots: [] },
  main: {
    img: 'plan-main', focus: 0.5,
    spots: [
      { x: 0.682, y: 0.336, area: 96, photo: 'r-great', mn: ['Зочны том өрөө', 'Ил зуух · Усан сан руу нээгдэнэ · Хотын үзэмж'], en: ['Great room', 'Fireplace · Opens to the pool · City view'] },
      { x: 0.480, y: 0.343, area: 74, photo: 'r-kitchen', mn: ['Гал тогоо, хоолны өрөө', 'Чулуун арал · 10 хүний ширээ'], en: ['Kitchen & dining', 'Stone island · Table for ten'] },
      { x: 0.279, y: 0.368, area: 38, photo: 'r-entrance', mn: ['Үүдний танхим', 'Эргэдэг хаалга · Хөвөгч шат'], en: ['Entrance hall', 'Pivot door · Floating stair'] },
      { x: 0.721, y: 0.577, area: 88, photo: 'r-spa', mn: ['Спа, дотор усан сан', '15 м усан сан · Саун · Жилийн турш'], en: ['Spa & indoor pool', '15 m lap pool · Sauna · Year-round'] },
      { x: 0.480, y: 0.577, area: 42, photo: 'r-cinema', mn: ['Гэрийн кино театр', '8 суудал · Дуу тусгаарлалттай'], en: ['Home cinema', 'Eight seats · Acoustically lined'] },
      { x: 0.300, y: 0.577, area: 36, mn: ['Зочны унтлагын өрөө', 'Өөрийн угаалгын өрөөтэй'], en: ['Guest suite', 'With its own bathroom'] },
    ],
  },
  upper: {
    img: 'plan-upper', focus: 0.5,
    spots: [
      { x: 0.682, y: 0.336, area: 62, photo: 'r-primary', mn: ['Мастер унтлагын өрөө', 'Хотын үзэмж · Ил зуух'], en: ['Primary suite', 'City view · Fireplace'] },
      { x: 0.325, y: 0.336, area: 41, photo: 'r-bath', mn: ['Мастер угаалгын өрөө, хувцасны өрөө', 'Чулуун ванн · Шүршүүр'], en: ['Primary bath & dressing', 'Stone tub · Rain shower'] },
      { x: 0.534, y: 0.320, area: 22, mn: ['Ажлын өрөө', 'Номын тавиур · Нам гүм'], en: ['Study', 'Library wall · Quiet'] },
      { x: 0.707, y: 0.545, area: 34, photo: 'r-bed2', mn: ['Унтлагын өрөө 2', 'Шинэсэн ойн үзэмж'], en: ['Bedroom two', 'Larch forest view'] },
      { x: 0.503, y: 0.545, area: 31, mn: ['Унтлагын өрөө 3', 'Хоёр ортой · Хүүхдийн өрөө'], en: ['Bedroom three', 'Twin beds · Children'] },
      { x: 0.300, y: 0.545, area: 40, mn: ['Гэр бүлийн амралтын өрөө', 'Зурагт · Буйдан'], en: ['Family lounge', 'Television · Sofa'] },
    ],
  },
  rooftop: {
    img: 'rooftop', focus: 0.45,
    spots: [
      { x: 0.300, y: 0.770, area: 58, zoom: 2.0, mn: ['Тэнгэрийн лаунж', 'Галын голомт · Хотын гэрэл'], en: ['Sky lounge', 'Fire pit · City lights'] },
      { x: 0.430, y: 0.540, area: 44, zoom: 2.4, mn: ['Гадаа хоолны хэсэг', 'Шинэсэн саравч · 8 хүний ширээ'], en: ['Outdoor dining', 'Larch pergola · Table for eight'] },
      { x: 0.735, y: 0.610, area: 26, zoom: 2.4, mn: ['Халуун ванн', 'Хуш модон ванн · Өвөл ч ажиллана'], en: ['Hot tub', 'Cedar tub · Works in winter too'] },
    ],
  },
  arrival: {
    img: 'arrival', focus: 0.5,
    spots: [
      { x: 0.503, y: 0.565, area: 38, photo: 'r-entrance', mn: ['Гол хаалга', 'Гэрэлтүүлэгтэй чулуун шат'], en: ['Entrance', 'Lit stone steps'] },
      { x: 0.200, y: 0.610, area: 120, zoom: 2.6, mn: ['Халаалттай гараж', '4 машин · Цэнэглэгчтэй'], en: ['Heated garage', 'Four cars · EV charging'] },
      { x: 0.400, y: 0.840, area: 310, zoom: 1.8, mn: ['Машины талбай', 'Чулуун хучилт · Халаалттай зам'], en: ['Motor court', 'Stone paving · Heated drive'] },
    ],
  },
}

const STATS = [['6', 'statBeds'], [1240, 'statArea', 'area'], ['0.48 га', 'statLand', 'land'], ['3', 'statLevels']]

// Fly-through clips played when leaving the overview
const FLIGHTS = { main: 'vid/fly-plan.mp4', arrival: 'vid/fly-arrival.mp4' }
// ...and the same clips reversed, for flying back out to it
const FLIGHTS_BACK = { main: 'vid/fly-plan-rev.mp4', arrival: 'vid/fly-arrival-rev.mp4' }

/* ---------- State ---------- */

const $ = id => document.getElementById(id)
const stage = $('stage'), canvas = $('canvas'), spotsEl = $('spots'), drift = $('drift')
const layers = [$('layerA'), $('layerB')]
const fly = $('fly')

const state = {
  lang: (navigator.language || 'mn').toLowerCase().startsWith('mn') ? 'mn' : (localStorage_get('lang') || 'mn'),
  unit: localStorage_get('unit') || 'm2',
  scene: 'overview',
  room: -1,          // index into the scene's spots, -1 = none
  layer: 0,
  panX: 0.5,         // which fraction of the image is centred when it is wider than the screen
  busy: false,
}
if (localStorage_get('lang')) state.lang = localStorage_get('lang')

function localStorage_get(k) { try { return localStorage.getItem('khyar-' + k) } catch { return null } }
function localStorage_set(k, v) { try { localStorage.setItem('khyar-' + k, v) } catch { /* private mode */ } }

const t = k => T[state.lang][k] ?? k
const small = () => window.innerWidth < 900
const srcFor = name => `img/${name}${small() && !name.startsWith('r-') ? '-m' : ''}.webp`
const viewOf = scene => (scene === 'main' || scene === 'upper') ? 'residence' : scene

function areaText(m2) {
  return state.unit === 'm2'
    ? `${m2.toLocaleString('en-US')} м²`
    : `${Math.round(m2 * M2_TO_FT2).toLocaleString('en-US')} sq ft`
}
const roomText = s => s[state.lang]

/* ---------- Layout: cover the stage, keep hotspots in image space ---------- */

let geo = { w: 0, h: 0, x: 0, y: 0 }
function layout() {
  const W = stage.clientWidth, H = stage.clientHeight
  let w = W, h = W / IMG_RATIO
  if (h < H) { h = H; w = H * IMG_RATIO }
  const maxShift = w - W
  let x = -clamp(state.panX * w - W / 2, 0, maxShift)
  // On wide screens the room drawer covers the left edge, so the chosen room
  // is centred in the space that is left (the picture may slide under the drawer).
  const drawerW = (state.room >= 0 && !small()) ? DRAWER_W : 0
  if (drawerW) {
    const sx = SCENES[state.scene].spots[state.room].x
    x = clamp((W + drawerW) / 2 - sx * w, W - w, drawerW)
  }
  const y = -(h - H) * 0.5
  geo = { w, h, x, y }
  canvas.style.width = w + 'px'
  canvas.style.height = h + 'px'
  canvas.style.transform = `translate3d(${x}px, ${y}px, 0)`
}
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/* ---------- Rendering ---------- */

function applyText() {
  document.documentElement.lang = state.lang
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t) })
  $('langBtn').textContent = state.lang === 'mn' ? 'EN' : 'МН'
  $('unitBtn').textContent = state.unit === 'm2' ? 'м² → sq ft' : 'sq ft → м²'
  $('backBtn').textContent = t('back')
  $('stats').innerHTML = STATS.map(([v, k, kind]) => {
    let val = v
    if (kind === 'area') val = areaText(v)
    if (kind === 'land') val = state.lang === 'mn' ? '0.48 га' : (state.unit === 'm2' ? '0.48 ha' : '1.2 acres')
    return `<div><dt>${val}</dt><dd>${t(k)}</dd></div>`
  }).join('')
  renderPanel()
}

function renderSpots() {
  const sc = SCENES[state.scene]
  spotsEl.innerHTML = ''
  sc.spots.forEach((s, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'spot' + (i === state.room ? ' is-on' : '')
    b.style.left = (s.x * 100) + '%'
    b.style.top = (s.y * 100) + '%'
    b.style.setProperty('--d', (i * 70) + 'ms')
    b.innerHTML = `<span>${i + 1}</span>`
    b.setAttribute('aria-label', roomText(s)[0])
    b.addEventListener('focus', () => { stage.scrollLeft = 0; stage.scrollTop = 0 })
    b.addEventListener('click', e => { e.stopPropagation(); selectRoom(i) })
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showHover(i) })
    b.addEventListener('pointerleave', hideHover)
    spotsEl.appendChild(b)
  })
}

function renderPanel() {
  const sc = SCENES[state.scene]
  stage.dataset.view = viewOf(state.scene)
  stage.dataset.scene = state.scene
  stage.dataset.room = state.room >= 0 ? 'on' : 'off'

  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('is-on', b.dataset.view === viewOf(state.scene)))
  const floor = state.scene === 'rooftop' ? 'roof' : state.scene
  document.querySelectorAll('#floors button').forEach(b => b.classList.toggle('is-on', b.dataset.floor === floor))

  if (state.scene === 'overview') return
  $('panelKicker').textContent = t('scene_' + state.scene)
  $('cards').innerHTML = sc.spots.map((s, i) => {
    const v = spotVisual(s)
    return `<button type="button" data-i="${i}">
      <span class="card-img" style="background-image:url(${v.image});background-size:${v.size};background-position:${v.pos}"></span>
      <span class="card-txt"><b><i>${i + 1}</i>${roomText(s)[0]}</b><em>${areaText(s.area)}</em></span>
    </button>`
  }).join('')
  $('cards').querySelectorAll('button').forEach(b => b.addEventListener('click', () => selectRoom(+b.dataset.i)))

  if (state.room >= 0) {
    const s = sc.spots[state.room]
    const num = String(state.room + 1).padStart(2, '0')
    const walkLabel = s.photo ? t('walk') : t('walkZoom')
    // Bottom sheet (phones)
    $('roomNum').textContent = num
    $('roomName').textContent = roomText(s)[0]
    $('roomMeta').textContent = `${areaText(s.area)} · ${roomText(s)[1]}`
    $('walkBtn').textContent = walkLabel
    // Side drawer (wide screens)
    const vs = visuals(s)
    setBg($('dPhoto'), vs[0], true)
    $('dBack').textContent = t('back')
    $('dKicker').textContent = `${t('lv_' + state.scene)} · ${num}`
    $('dName').textContent = roomText(s)[0]
    $('dSpecs').innerHTML =
      `<div><dt>${t('specArea')}</dt><dd>${areaText(s.area)}</dd></div>` +
      `<div><dt>${t('specLevel')}</dt><dd>${t('lv_' + state.scene)}</dd></div>` +
      roomText(s)[1].split(' · ').map(f => `<div class="wide"><dd>${f}</dd></div>`).join('')
    $('dWalk').textContent = walkLabel
    $('dThumbs').innerHTML = vs.map((v, k) => `<button type="button" data-k="${k}" aria-label="${k + 1}"></button>`).join('')
    $('dThumbs').querySelectorAll('button').forEach((b, k) => {
      setBg(b, vs[k], false)
      b.addEventListener('click', () => openLightbox(state.room, k))
    })
  }
  spotsEl.querySelectorAll('.spot').forEach((el, i) => el.classList.toggle('is-on', i === state.room))
}

/* ---------- Scene changes ---------- */

function preload(name) { const i = new Image(); i.src = srcFor(name); return i }

function showImage(name, instant) {
  return new Promise(resolve => {
    const next = layers[1 - state.layer], cur = layers[state.layer]
    const done = () => {
      next.classList.add('is-on'); cur.classList.remove('is-on')
      state.layer = 1 - state.layer
      resolve()
    }
    next.onload = done
    next.onerror = done
    next.src = srcFor(name)
    if (next.complete && next.naturalWidth) { next.onload = null; done() }
    if (instant) next.style.transition = 'none'
    requestAnimationFrame(() => { next.style.transition = '' })
  })
}

function playFlight(src) {
  return new Promise(resolve => {
    let finished = false
    const end = () => { if (finished) return; finished = true; clearTimeout(timer); resolve() }
    const timer = setTimeout(end, 9000) // never get stuck on a slow connection
    fly.onended = end
    fly.onerror = end
    fly.src = src
    fly.currentTime = 0
    fly.classList.add('is-on')
    const p = fly.play()
    if (p && p.catch) p.catch(end)
  })
}

async function goScene(name) {
  if (state.busy || name === state.scene) return
  state.busy = true
  hideHover()
  const from = state.scene
  stage.classList.add('is-moving')
  state.room = -1

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const clip = calm ? null
    : from === 'overview' ? FLIGHTS[name]
    : name === 'overview' ? FLIGHTS_BACK[from]
    : null
  const target = SCENES[name]
  preload(target.img)
  stopGlimmer()

  if (clip) {
    // Centre the picture the way the clip is framed, play it, then swap to the still.
    canvas.classList.add('is-panning'); state.panX = 0.5; layout()
    spotsEl.innerHTML = ''
    stage.dataset.view = viewOf(name)
    restartDrift(true)
    await playFlight(clip)
    state.scene = name
    await showImage(target.img, true)
    restartDrift(false)
    fly.classList.remove('is-on')
    canvas.classList.add('is-panning')
  } else {
    // Between floors the picture slides the way a lift would move
    const order = ['main', 'upper', 'rooftop']
    const d = order.indexOf(name) - order.indexOf(from)
    drift.dataset.lift = (order.includes(name) && order.includes(from)) ? (d > 0 ? 'up' : 'down') : ''
    state.scene = name
    spotsEl.innerHTML = ''
    canvas.classList.add('is-panning'); state.panX = target.focus; layout()
    await showImage(target.img)
  }

  state.panX = target.focus; layout()
  renderSpots()
  renderPanel()
  startGlimmer(target.img)
  stage.classList.remove('is-moving')
  state.busy = false
  history.replaceState(null, '', name === 'overview' ? location.pathname : '#' + name)
}

function selectRoom(i) {
  if (state.busy) return
  state.room = i
  hideHover()
  if (i >= 0) { state.panX = SCENES[state.scene].spots[i].x; canvas.classList.add('is-panning'); layout() }
  stage.style.setProperty('--room-x', i >= 0 ? SCENES[state.scene].spots[i].x : 0.5)
  renderPanel()
}

/* ---------- Hover card (mouse only) ---------- */

const hover = $('hovercard')
function spotVisual(s) {
  // Small CSS background for a room: its own render, or a zoom into the scene.
  if (s.photo) return { image: `img/${s.photo}-t.webp`, size: 'cover', pos: 'center' }
  const z = s.zoom || 3
  return { image: `img/${SCENES[state.scene].img}-m.webp`, size: `${z * 100}%`, pos: `${s.x * 100}% ${s.y * 100}%` }
}
// Every picture a room has: its interior render (if any), then where it sits in the scene.
function visuals(s) {
  const z = s.zoom || 3
  const where = { scene: SCENES[state.scene].img, size: `${z * 100}%`, pos: `${s.x * 100}% ${s.y * 100}%` }
  return s.photo ? [{ photo: s.photo }, where] : [where]
}
function setBg(el, v, large) {
  if (v.photo) {
    el.style.backgroundImage = `url(img/${v.photo}${large ? '' : '-t'}.webp)`
    el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'
  } else {
    el.style.backgroundImage = `url(img/${v.scene}${large ? '' : '-m'}.webp)`
    el.style.backgroundSize = v.size; el.style.backgroundPosition = v.pos
  }
}
function showHover(i) {
  const s = SCENES[state.scene].spots[i]
  const v = spotVisual(s)
  $('hcImg').style.backgroundImage = `url(${v.image})`
  $('hcImg').style.backgroundSize = v.size
  $('hcImg').style.backgroundPosition = v.pos
  $('hcName').textContent = roomText(s)[0]
  $('hcMeta').textContent = `${areaText(s.area)} · ${roomText(s)[1]}`
  const r = spotsEl.children[i].getBoundingClientRect()
  const W = stage.clientWidth
  hover.style.left = clamp(r.right + 6, 12, W - 292) + 'px'
  hover.style.top = clamp(r.top - 30, 90, stage.clientHeight - 330) + 'px'
  hover.classList.add('is-on')
}
function hideHover() { hover.classList.remove('is-on') }

/* ---------- Walk inside ---------- */

const lb = $('lightbox')
let lbIndex = 0
function openLightbox(i, k = 0) {
  lbIndex = i
  const s = SCENES[state.scene].spots[i]
  const img = $('lbImg')
  img.classList.remove('is-in')
  setBg(img, visuals(s)[k] || visuals(s)[0], true)
  $('lbName').textContent = roomText(s)[0]
  $('lbMeta').textContent = `${areaText(s.area)} · ${roomText(s)[1]}`
  lb.hidden = false
  requestAnimationFrame(() => requestAnimationFrame(() => { lb.classList.add('is-on'); img.classList.add('is-in') }))
}
function closeLightbox() {
  lb.classList.remove('is-on')
  setTimeout(() => { lb.hidden = true }, 350)
}
function stepLightbox(d) {
  const n = SCENES[state.scene].spots.length
  const i = (lbIndex + d + n) % n
  state.room = i; renderPanel(); openLightbox(i)
}

/* ---------- Contact ---------- */

const modal = $('modal')
function openModal() {
  const s = state.room >= 0 ? SCENES[state.scene].spots[state.room] : null
  $('modalSub').textContent = s ? `${t('modalSubRoom')} ${roomText(s)[0]}` : t('modalSubNone')
  $('form').hidden = false; $('modalDone').hidden = true
  modal.hidden = false
  requestAnimationFrame(() => modal.classList.add('is-on'))
}
function closeModal() { modal.classList.remove('is-on'); setTimeout(() => { modal.hidden = true }, 300) }

/* ---------- Life: slow drift and shimmering lights ---------- */

function restartDrift(hold) {
  // hold = keep the picture perfectly still (while a clip plays over it)
  drift.style.animation = 'none'
  void drift.offsetWidth
  drift.style.animation = hold ? 'none' : ''
}

// The shimmer finds the warm lights and the pool water in each picture and
// makes them twinkle, so a still render feels alive.
const glim = $('glim'), gctx = glim.getContext('2d')
let glimPoints = [], glimRaf = 0, glimLast = 0, glimToken = 0
const sprite = (r, g, b) => {
  const c = document.createElement('canvas'); c.width = c.height = 64
  const x = c.getContext('2d'), grd = x.createRadialGradient(32, 32, 0, 32, 32, 32)
  grd.addColorStop(0, `rgba(${r},${g},${b},1)`); grd.addColorStop(0.35, `rgba(${r},${g},${b},0.35)`); grd.addColorStop(1, `rgba(${r},${g},${b},0)`)
  x.fillStyle = grd; x.fillRect(0, 0, 64, 64)
  return c
}
const SPRITES = { warm: sprite(255, 214, 150), water: sprite(170, 240, 255) }

function stopGlimmer() {
  glimToken++
  cancelAnimationFrame(glimRaf); glimRaf = 0
  glim.classList.remove('is-on')
}
function startGlimmer(name) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const token = ++glimToken
  const img = new Image()
  img.onload = () => {
    if (token !== glimToken) return
    const w = 240, h = 136, c = document.createElement('canvas'); c.width = w; c.height = h
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h)
    let d
    try { d = x.getImageData(0, 0, w, h).data } catch { return }
    const warm = [], water = []
    for (let i = 0; i < w * h; i++) {
      const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]
      if (r > 228 && g > 160 && b < 150 && r - b > 95) warm.push(i)
      else if (b > 150 && g > 140 && r < 120) water.push(i)
    }
    const pick = (arr, n, type) => {
      const out = []
      for (let k = 0; k < n && arr.length; k++) {
        const i = arr[(Math.random() * arr.length) | 0]
        out.push({ x: (i % w) / w, y: ((i / w) | 0) / h, type, ph: Math.random() * 6.28, sp: 0.6 + Math.random() * 1.8, sz: type === 'warm' ? 5 + Math.random() * 9 : 8 + Math.random() * 14 })
      }
      return out
    }
    glimPoints = pick(warm, 130, 'warm').concat(pick(water, 70, 'water'))
    glim.classList.add('is-on')
    const frame = now => {
      if (token !== glimToken) return
      glimRaf = requestAnimationFrame(frame)
      if (now - glimLast < 42 || document.hidden || !lb.hidden) return
      glimLast = now
      const tt = now / 1000, W = glim.width, H = glim.height
      gctx.clearRect(0, 0, W, H)
      gctx.globalCompositeOperation = 'lighter'
      for (const p of glimPoints) {
        const wave = Math.sin(tt * p.sp + p.ph)
        if (p.type === 'warm') {
          gctx.globalAlpha = 0.05 + 0.3 * Math.max(0, wave) ** 3
          gctx.drawImage(SPRITES.warm, p.x * W - p.sz, p.y * H - p.sz, p.sz * 2, p.sz * 2)
        } else {
          gctx.globalAlpha = 0.04 + 0.2 * Math.max(0, wave) ** 2
          const dx = Math.sin(tt * 0.5 + p.ph) * 6
          gctx.drawImage(SPRITES.water, p.x * W - p.sz + dx, p.y * H - p.sz * 0.5, p.sz * 2, p.sz)
        }
      }
      gctx.globalAlpha = 1
    }
    glimRaf = requestAnimationFrame(frame)
  }
  img.src = `img/${name}-t.webp`
}

/* ---------- Wiring ---------- */

$('brand').addEventListener('click', () => goScene('overview'))
$('enterBtn').addEventListener('click', () => goScene('main'))
document.querySelectorAll('#tabs button').forEach(b => b.addEventListener('click', () => {
  const v = b.dataset.view
  goScene(v === 'residence' ? (state.scene === 'upper' ? 'upper' : 'main') : v)
}))
document.querySelectorAll('#floors button').forEach(b => b.addEventListener('click', () => {
  goScene(b.dataset.floor === 'roof' ? 'rooftop' : b.dataset.floor)
}))
$('backBtn').addEventListener('click', () => { state.room = -1; canvas.classList.add('is-panning'); state.panX = SCENES[state.scene].focus; layout(); renderPanel() })
$('walkBtn').addEventListener('click', () => { if (state.room >= 0) openLightbox(state.room) })
$('bookBtn').addEventListener('click', openModal)
$('dBook').addEventListener('click', openModal)
$('dWalk').addEventListener('click', () => { if (state.room >= 0) openLightbox(state.room) })
$('dPhoto').addEventListener('click', () => { if (state.room >= 0) openLightbox(state.room) })
$('dBack').addEventListener('click', () => $('backBtn').click())
$('contactBtn').addEventListener('click', openModal)
$('lbClose').addEventListener('click', closeLightbox)
$('lbPrev').addEventListener('click', () => stepLightbox(-1))
$('lbNext').addEventListener('click', () => stepLightbox(1))
$('modalX').addEventListener('click', closeModal)
modal.addEventListener('click', e => { if (e.target === modal) closeModal() })
$('form').addEventListener('submit', e => { e.preventDefault(); $('form').hidden = true; $('modalDone').hidden = false })

$('langBtn').addEventListener('click', () => {
  state.lang = state.lang === 'mn' ? 'en' : 'mn'; localStorage_set('lang', state.lang); applyText()
})
$('unitBtn').addEventListener('click', () => {
  state.unit = state.unit === 'm2' ? 'ft2' : 'm2'; localStorage_set('unit', state.unit); applyText()
})

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!modal.hidden) closeModal()
    else if (!lb.hidden) closeLightbox()
    else if (state.room >= 0) $('backBtn').click()
  }
  if (!lb.hidden && e.key === 'ArrowRight') stepLightbox(1)
  if (!lb.hidden && e.key === 'ArrowLeft') stepLightbox(-1)
})

// Drag sideways to look around when the picture is wider than the screen (phones).
let drag = null
canvas.addEventListener('pointerdown', e => {
  if (e.target.closest('.spot') || geo.w <= stage.clientWidth + 1) return
  drag = { x: e.clientX, pan: state.panX }
  canvas.classList.remove('is-panning')
})
window.addEventListener('pointermove', e => {
  if (!drag) return
  const W = stage.clientWidth
  const centre = clamp(drag.pan * geo.w - (e.clientX - drag.x), W / 2, geo.w - W / 2)
  state.panX = centre / geo.w
  layout()
})
window.addEventListener('pointerup', () => { drag = null })
window.addEventListener('pointercancel', () => { drag = null })

window.addEventListener('resize', () => { canvas.classList.remove('is-panning'); layout() })
// Focusing an off-screen hotspot must not scroll the stage sideways.
stage.addEventListener('scroll', () => { stage.scrollLeft = 0; stage.scrollTop = 0 })

/* ---------- Start ---------- */

function start() {
  const wanted = location.hash.slice(1)
  if (SCENES[wanted]) state.scene = wanted
  state.panX = SCENES[state.scene].focus
  layout()
  layers[0].src = srcFor(SCENES[state.scene].img)
  applyText()
  renderSpots()
  renderPanel()
  startGlimmer(SCENES[state.scene].img)
  // Warm up the next likely pictures and the fly-through once the page is idle.
  const idle = window.requestIdleCallback || (fn => setTimeout(fn, 1200))
  idle(() => {
    ['plan-main', 'arrival', 'rooftop', 'plan-upper'].forEach(preload)
    if (!small() || (navigator.connection && navigator.connection.effectiveType === '4g')) {
      Object.values(FLIGHTS).forEach(src => { fetch(src).catch(() => {}) })
    }
  })
}
start()
