/* Khyar · Zaisan — interactive villa concept demo.
   The whole visit is driven by scrolling: the page is tall, the stage is fixed,
   and the scroll position walks a timeline of stills, cross-fades and two
   fly-through films that are scrubbed frame by frame.
   Every scene is a 16:9 render; hotspots are placed in image coordinates and
   the canvas is scaled to cover the screen, so the dots stay glued to the rooms. */

const IMG_RATIO = 2400 / 1357
const DRAWER_W = 400

/* ---------- Content ---------- */

const T = {
  mn: {
    brand: 'ХЯР', brandSub: 'Зайсан · Улаанбаатар', contact: 'Холбогдох',
    tabResidence: 'Байшин', tabRooftop: 'Дээвэр', tabArrival: 'Угтах хэсэг',
    floorRoof: 'Дээвэр', floorUpper: '2-р давхар', floorMain: '1-р давхар',
    introKicker: 'Ганц айлын вилла · Зайсангийн энгэр',
    introTitle: 'Хяр',
    introLead: 'Богд уулын хярд, хотын гэрлийн дээр орших гурван түвшинтэй вилла. Доош гүйлгэхэд байшин дундуур аялна.',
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
    outKicker: 'Lhagva Studio · Энэ бол жишээ ажил',
    outTitle: 'Таны төсөлд ч ийм сайт хийж өгнө',
    outLead: 'Энэ вилла зохиомол, харин сайт нь бодит. Орон сууц, хотхон, оффис, амралтын газрын төслөө зураг, рендерээс нь эхлээд худалдан авагчдад ингэж үзүүлээрэй.',
    out1: 'Танай вэб дээр', out1d: 'Одоо байгаа сайтад тань хэсэг болгож суулгана.',
    out2: 'Тусдаа линк', out2d: 'Зөвхөн энэ төсөлд зориулсан, зар сурталчилгаанд тавих хуудас.',
    out3: 'Шинэ вэбсайт', out3d: 'Байгууллагын вэбийг бүхлээр нь шинээр хийнэ.',
    outBrand: 'Танай байгууллагын өнгө, лого, фонтод тааруулна.',
    outCall: 'Залгах', outCta: 'Хүсэлт үлдээх', outWork: 'Бусад ажлууд', railOut: 'Танд зориулж',
    pitchTitle: 'Төслөө ярилцъя', pitchSub: 'Шууд залгаж, бичиж болно. Эсвэл нэр, утсаа үлдээгээрэй, бид эргээд холбогдоно.',
    pitchNote: 'Байгууллага, төслийн тухай товч', pitchSend: 'Илгээх', pitchSending: 'Илгээж байна…',
    pitchDone: 'Баярлалаа! Хүсэлт очлоо, удахгүй холбогдоно.',
    pitchFail: 'Илгээж чадсангүй. 8921-2206 руу залгах эсвэл lhagvajavproo@gmail.com руу бичээрэй.',
    demoNote: 'Концепт демо · Зохиомол төсөл · Lhagva Studio',
    scrollHint: 'Доош гүйлгээрэй', railOverview: 'Тойм', lookHint: 'Чирж эргэн тойрноо хараарай', panoHint: '360° · Чирж эргүүлээрэй',
    specArea: 'Талбай', specLevel: 'Түвшин', lv_main: '1-р давхар', lv_upper: '2-р давхар', lv_rooftop: 'Дээвэр', 
  },
  en: {
    brand: 'KHYAR', brandSub: 'Zaisan · Ulaanbaatar', contact: 'Contact',
    tabResidence: 'Residence', tabRooftop: 'Rooftop', tabArrival: 'Arrival',
    floorRoof: 'Roof', floorUpper: 'Upper', floorMain: 'Main',
    introKicker: 'Single residence · Zaisan ridge',
    introTitle: 'Khyar',
    introLead: 'A three-level villa on the Bogd Khan ridge, above the lights of the city. Scroll down to travel through the house.',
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
    outKicker: 'Lhagva Studio · This is a sample',
    outTitle: 'We can build this for your project',
    outLead: 'The villa is fictional, the website is real. Show your apartments, compound, office or resort to buyers like this, starting from your drawings and renders.',
    out1: 'On your website', out1d: 'Added as a section of the site you already have.',
    out2: 'A dedicated link', out2d: 'A page for this one project, ready for ads and sharing.',
    out3: 'A new website', out3d: 'Your whole company site, built from scratch.',
    outBrand: 'Matched to your brand colours, logo and type.',
    outCall: 'Call', outCta: 'Leave a request', outWork: 'More work', railOut: 'For you',
    pitchTitle: 'Tell us about your project', pitchSub: 'Call or write directly, or leave your name and phone and we will get back to you.',
    pitchNote: 'Your company and project, briefly', pitchSend: 'Send', pitchSending: 'Sending…',
    pitchDone: 'Thank you! Your request has arrived, we will be in touch soon.',
    pitchFail: 'Could not send. Please call 8921-2206 or write to lhagvajavproo@gmail.com.',
    demoNote: 'Concept demo · Fictional property · Lhagva Studio',
    scrollHint: 'Scroll down', railOverview: 'Overview', lookHint: 'Drag to look around', panoHint: '360° · Drag to turn',
    specArea: 'Size', specLevel: 'Level', lv_main: 'Main floor', lv_upper: 'Upper floor', lv_rooftop: 'Rooftop', 
  },
}

// x / y are fractions of the scene image. `photo` is a dedicated interior
// render; rooms without one zoom into the scene itself.
const SCENES = {
  overview: { img: 'hero', focus: 0.42, spots: [] },
  main: {
    img: 'plan-main', focus: 0.5,
    spots: [
      { x: 0.682, y: 0.336, area: 96, photo: 'r-great', pano: 'p-great', yaw: -0.5, mn: ['Зочны том өрөө', 'Ил зуух · Усан сан руу нээгдэнэ · Хотын үзэмж'], en: ['Great room', 'Fireplace · Opens to the pool · City view'] },
      { x: 0.480, y: 0.343, area: 74, photo: 'r-kitchen', pano: 'p-kitchen', yaw: 0.75, mn: ['Гал тогоо, хоолны өрөө', 'Чулуун арал · 10 хүний ширээ'], en: ['Kitchen & dining', 'Stone island · Table for ten'] },
      { x: 0.279, y: 0.368, area: 38, photo: 'r-entrance', pano: 'p-entrance', yaw: 0.31, mn: ['Үүдний танхим', 'Эргэдэг хаалга · Хөвөгч шат'], en: ['Entrance hall', 'Pivot door · Floating stair'] },
      { x: 0.721, y: 0.577, area: 88, photo: 'r-spa', pano: 'p-spa', yaw: 0.31, mn: ['Спа, дотор усан сан', '15 м усан сан · Саун · Жилийн турш'], en: ['Spa & indoor pool', '15 m lap pool · Sauna · Year-round'] },
      { x: 0.480, y: 0.577, area: 42, photo: 'r-cinema', pano: 'p-cinema', yaw: 0.0, mn: ['Гэрийн кино театр', '8 суудал · Дуу тусгаарлалттай'], en: ['Home cinema', 'Eight seats · Acoustically lined'] },
      { x: 0.300, y: 0.577, area: 36, photo: 'r-guest', pano: 'p-guest', yaw: 0.31, mn: ['Зочны унтлагын өрөө', 'Өөрийн угаалгын өрөөтэй'], en: ['Guest suite', 'With its own bathroom'] },
    ],
  },
  upper: {
    img: 'plan-upper', focus: 0.5,
    spots: [
      { x: 0.682, y: 0.336, area: 62, photo: 'r-primary', pano: 'p-primary', yaw: 0.5, mn: ['Мастер унтлагын өрөө', 'Хотын үзэмж · Ил зуух'], en: ['Primary suite', 'City view · Fireplace'] },
      { x: 0.325, y: 0.336, area: 41, photo: 'r-bath', pano: 'p-bath', yaw: 0.0, mn: ['Мастер угаалгын өрөө, хувцасны өрөө', 'Чулуун ванн · Шүршүүр'], en: ['Primary bath & dressing', 'Stone tub · Rain shower'] },
      { x: 0.534, y: 0.320, area: 22, photo: 'r-study', pano: 'p-study', yaw: -0.19, mn: ['Ажлын өрөө', 'Номын тавиур · Нам гүм'], en: ['Study', 'Library wall · Quiet'] },
      { x: 0.707, y: 0.545, area: 34, photo: 'r-bed2', pano: 'p-bed2', yaw: -0.31, mn: ['Унтлагын өрөө 2', 'Шинэсэн ойн үзэмж'], en: ['Bedroom two', 'Larch forest view'] },
      { x: 0.503, y: 0.545, area: 31, photo: 'r-bed3', pano: 'p-bed3', yaw: -0.31, mn: ['Унтлагын өрөө 3', 'Хоёр ортой · Хүүхдийн өрөө'], en: ['Bedroom three', 'Twin beds · Children'] },
      { x: 0.300, y: 0.545, area: 40, photo: 'r-lounge', pano: 'p-lounge', yaw: -0.31, mn: ['Гэр бүлийн амралтын өрөө', 'Зурагт · Буйдан'], en: ['Family lounge', 'Television · Sofa'] },
    ],
  },
  rooftop: {
    img: 'rooftop', focus: 0.45,
    spots: [
      { x: 0.300, y: 0.770, area: 58, zoom: 2.0, photo: 'r-sky', pano: 'p-roof', yaw: -2.07, mn: ['Тэнгэрийн лаунж', 'Галын голомт · Хотын гэрэл'], en: ['Sky lounge', 'Fire pit · City lights'] },
      { x: 0.430, y: 0.540, area: 44, zoom: 2.4, photo: 'r-dining', pano: 'p-roof', yaw: 0.0, mn: ['Гадаа хоолны хэсэг', 'Шинэсэн саравч · 8 хүний ширээ'], en: ['Outdoor dining', 'Larch pergola · Table for eight'] },
      { x: 0.735, y: 0.610, area: 26, zoom: 2.4, photo: 'r-tub', pano: 'p-roof', yaw: 1.19, mn: ['Халуун ванн', 'Хуш модон ванн · Өвөл ч ажиллана'], en: ['Hot tub', 'Cedar tub · Works in winter too'] },
    ],
  },
}

const STATS = [['6', 'statBeds'], [1240, 'statArea', 'area'], ['0.48 га', 'statLand', 'land'], ['3', 'statLevels']]

/* ---------- The scroll timeline ---------- */

// One continuous film runs under the whole visit: the aerial view, the dive
// into the main floor as the roof lifts away, then the house rebuilding while
// the camera lands on the rooftop terrace. Scrolling scrubs it.
// "hold" = a stop you can explore (the film rests on frame f),
// "film" = travelling from frame f0 to f1.
const FILM_COUNT = 283
const F_AERIAL = 0, F_MAIN = 129, F_ROOF = 282
const TL = [
  { k: 'hold', scene: 'overview', f: F_AERIAL, len: 1.3 },
  { k: 'film', from: 'overview', to: 'main', f0: F_AERIAL, f1: F_MAIN, len: 2.8 },
  { k: 'hold', scene: 'main', f: F_MAIN, len: 1.2 },
  { k: 'film', from: 'main', to: 'rooftop', f0: F_MAIN, f1: F_ROOF, len: 3.0 },
  { k: 'hold', scene: 'rooftop', f: F_ROOF, len: 1.0 },
]
let acc = 0
TL.forEach(s => { s.start = acc; acc += s.len; s.end = acc })
const OUTRO = 1.0            // after the last stop: the studio's own pitch
const TOTAL = acc + OUTRO
const holdOf = scene => TL.find(s => s.k === 'hold' && s.scene === scene)
// Where each stop sits on the timeline (used by the rail and the buttons)
const STOPS = [
  { scene: 'overview', label: 'railOverview', at: 0 },
  { scene: 'main', label: 'tabResidence', at: holdOf('main').start + 0.5 },
  { scene: 'rooftop', label: 'lv_rooftop', at: holdOf('rooftop').start + 0.6 },
  { scene: 'outro', label: 'railOut', at: TOTAL },
]

/* ---------- State ---------- */

const $ = id => document.getElementById(id)
const stage = $('stage'), canvas = $('canvas'), spotsEl = $('spots'), drift = $('drift')
const layers = [$('layerA'), $('layerB')]
const filmEl = $('film'), fctx = filmEl.getContext('2d')

const state = {
  lang: localStorage_get('lang') || 'mn',
  scene: 'overview',   // the scene that is currently explorable ('' while travelling)
  near: 'overview',    // the stop we are closest to (for the rail)
  room: -1,
  pos: 0,              // smoothed timeline position, in screens
  userPan: 0,          // sideways drag on phones, in image fractions
  floor: 'main',       // which cutaway is shown at the residence stop
  floorMix: 0,         // 0 = main floor, 1 = upper floor (eased)
}

function localStorage_get(k) { try { return localStorage.getItem('khyar-' + k) } catch { return null } }
function localStorage_set(k, v) { try { localStorage.setItem('khyar-' + k, v) } catch { /* private mode */ } }

const t = k => T[state.lang][k] ?? k
const small = () => window.innerWidth < 900
const srcFor = name => `img/${name}${small() && !name.startsWith('r-') ? '-m' : ''}.webp`
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const lerp = (a, b, k) => a + (b - a) * k
const smooth = k => k * k * (3 - 2 * k)

const areaText = m2 => `${m2.toLocaleString('en-US')} м²`
const roomText = s => s[state.lang]

/* ---------- Pictures ---------- */

const stills = {}
function loadStill(name) {
  if (!stills[name]) { const i = new Image(); i.decoding = 'async'; i.src = srcFor(name); stills[name] = i }
  return stills[name]
}
function setLayer(i, scene, opacity, transform) {
  // `scene` is a key of SCENES; null keeps whatever picture the layer has
  const el = layers[i]
  if (scene && el.dataset.name !== scene) { el.dataset.name = scene; el.src = srcFor(SCENES[scene].img) }
  el.style.opacity = opacity
  el.style.transform = transform || ''
}

// The journey film: one frame sequence at the clips' full resolution.
// Loading goes coarse to fine (every 8th frame, then 4th, 2nd, every frame) and
// nearest-first, so scrubbing works within moments and sharpens as more arrives.
const filmFrames = new Array(FILM_COUNT)
const FILM_STEP = small() ? 2 : 1          // phones carry every second frame
const filmDir = `film/${small() ? 'm' : 'd'}`
let filmWant = 0, filmBusy = 0
const frameReady = i => filmFrames[i] && filmFrames[i].complete && filmFrames[i].naturalWidth > 0
function pumpFilm() {
  while (filmBusy < 8) {
    let pick = -1
    for (const stride of [8, 4, 2, 1]) {
      if (stride < FILM_STEP) break
      const base = Math.round(filmWant / stride) * stride
      for (let d = 0; d < FILM_COUNT && pick < 0; d += stride) {
        const a = base + d, b = base - d
        if (a < FILM_COUNT && !filmFrames[a]) pick = a
        else if (b >= 0 && b < FILM_COUNT && !filmFrames[b]) pick = b
      }
      if (pick >= 0) break
    }
    if (pick < 0) return
    const img = new Image()
    img.decoding = 'async'
    filmBusy++
    img.onload = img.onerror = () => { filmBusy--; pumpFilm() }
    img.src = `${filmDir}/f${String(pick).padStart(3, '0')}.webp`
    filmFrames[pick] = img
  }
}
let filmDrawn = -1
// Draws the stored frame nearest to `fpos`. Frames are never blended: mixing two
// frames of a moving camera smears the picture. Returns false if nothing has loaded yet.
function drawFilm(fpos) {
  filmWant = clamp(Math.round(fpos), 0, FILM_COUNT - 1)
  pumpFilm()
  let i = -1
  for (let d = 0; d < FILM_COUNT && i < 0; d++) {
    if (frameReady(filmWant - d)) i = filmWant - d
    else if (frameReady(filmWant + d)) i = filmWant + d
  }
  if (i < 0) return false
  if (i !== filmDrawn) { fctx.drawImage(filmFrames[i], 0, 0, filmEl.width, filmEl.height); filmDrawn = i }
  return true
}

/* ---------- Layout: cover the stage, keep hotspots in image space ---------- */

let geo = { w: 0, h: 0, x: 0, y: 0 }, curX = null
function layout(pan, snap) {
  const W = stage.clientWidth, H = stage.clientHeight
  let w = W, h = W / IMG_RATIO
  // Tall screens (phones held upright): filling the screen would crop the house
  // down to one side of it, so the picture is fitted as a wide band instead and
  // the whole building stays in view.
  const fit = W / H < 0.9
  if (fit) { w = W * 1.5; h = w / IMG_RATIO }
  else if (h < H) { h = H; w = H * IMG_RATIO }
  stage.classList.toggle('is-fit', fit)
  let x = -clamp(pan * w - W / 2, 0, w - W)
  // On wide screens the room drawer covers the left edge, so the chosen room
  // is centred in the space that is left (the picture may slide under the drawer).
  if (state.room >= 0 && state.scene && !small()) {
    const sx = SCENES[state.scene].spots[state.room].x
    x = clamp((W + DRAWER_W) / 2 - sx * w, W - w, DRAWER_W)
  }
  curX = (curX === null || snap) ? x : lerp(curX, x, 0.12)
  if (Math.abs(curX - x) < 0.3) curX = x
  // the band sits between the top bar and the bottom sheet
  const y = fit ? Math.max(84, (84 + (H - 230)) / 2 - h / 2) : -(h - H) * 0.5
  if (geo.w !== w || geo.h !== h) { canvas.style.width = w + 'px'; canvas.style.height = h + 'px' }
  canvas.style.transform = `translate3d(${curX.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
  geo = { w, h, x: curX, y }
}

/* ---------- The frame loop: scroll position -> what is on screen ---------- */

let snapNext = true
function targetPos() { return clamp(window.scrollY / window.innerHeight, 0, TOTAL) }

function frame() {
  requestAnimationFrame(frame)
  const target = targetPos()
  // ease towards the scroll position so wheel steps turn into a glide
  state.pos = snapNext ? target : lerp(state.pos, target, 0.11)
  if (Math.abs(state.pos - target) < 0.0005) state.pos = target
  const pos = state.pos

  const seg = TL.find(s => pos < s.end) || TL[TL.length - 1]
  const k = clamp((pos - seg.start) / seg.len)
  let scene = '', near, pan, spotsAlpha = 0, filmAlpha = 0

  // the floor switch at the residence stop eases between the two cutaways
  state.floorMix = lerp(state.floorMix, state.floor === 'upper' ? 1 : 0, snapNext ? 1 : 0.1)
  if (Math.abs(state.floorMix - (state.floor === 'upper' ? 1 : 0)) < 0.004) state.floorMix = state.floor === 'upper' ? 1 : 0

  if (seg.k === 'hold') {
    near = seg.scene
    const first = seg === TL[0], last = seg === TL[TL.length - 1]
    const edge = Math.min(1, first ? 1 : k / 0.14, last ? 1 : (1 - k) / 0.14)
    spotsAlpha = edge
    if (seg.scene === 'main') {
      const m = state.floorMix
      scene = m > 0.5 ? 'upper' : 'main'
      setLayer(0, 'main', 1, `translateY(${(m * 6).toFixed(2)}%) scale(${(1 + m * 0.04).toFixed(3)})`)
      setLayer(1, 'upper', m, `translateY(${((m - 1) * 6).toFixed(2)}%) scale(${(1.04 - m * 0.04).toFixed(3)})`)
      spotsAlpha = edge * Math.abs(m * 2 - 1)
      // at the edges of the stop the film takes over again, so it must show the main floor
      if (m > 0.02 && edge < 1) state.floor = 'main'
    } else {
      scene = seg.scene
      setLayer(0, seg.scene, 1); setLayer(1, null, 0)
    }
    // the sharp still sits on top while you explore; the film is ready underneath
    if (seg.f !== undefined && drawFilm(seg.f)) filmAlpha = 1 - edge
    pan = SCENES[scene].focus
  } else if (seg.k === 'film') {
    near = k < 0.5 ? seg.from : seg.to
    const e = smooth(k)
    setLayer(0, k < 0.5 ? seg.from : seg.to, 1); setLayer(1, null, 0)
    if (drawFilm(lerp(seg.f0, seg.f1, e))) filmAlpha = 1
    pan = lerp(SCENES[seg.from].focus, 0.5, Math.min(1, k * 5))
    if (k > 0.8) pan = lerp(0.5, SCENES[seg.to].focus, (k - 0.8) * 5)
  }

  if (scene !== state.scene) setScene(scene)

  // overview text fades as soon as the journey starts (only on the first pass)
  const introA = pos < TL[0].end ? 1 - clamp((pos - 0.08) / 0.32) : 0
  if (seg === TL[0]) spotsAlpha *= 1 - introA
  stage.style.setProperty('--intro', introA.toFixed(3))
  stage.classList.toggle('intro-off', introA < 0.02)
  // past the last stop the house dims and the pitch comes up
  const outA = clamp((pos - (TOTAL - OUTRO) - 0.12) / 0.5)
  spotsAlpha *= 1 - outA
  if (outA > 0.5) near = 'outro'
  if (near !== state.near) { state.near = near; renderRail() }
  stage.style.setProperty('--outro', outA.toFixed(3))
  stage.classList.toggle('outro-on', outA > 0.5)
  stage.style.setProperty('--progress', (pos / TOTAL).toFixed(4))
  filmEl.style.opacity = filmAlpha
  spotsEl.style.opacity = spotsAlpha
  spotsEl.style.pointerEvents = spotsAlpha > 0.6 ? 'auto' : 'none'


  const room = state.room >= 0 && state.scene ? SCENES[state.scene].spots[state.room] : null
  layout(room ? room.x : clamp(pan + (scene ? state.userPan : 0)), snapNext)
  snapNext = false
}

function setScene(scene) {
  if (scene !== 'main' && scene !== 'upper') state.floor = 'main'
  state.scene = scene
  state.room = -1
  state.userPan = 0
  hideHover()
  stopGlimmer()
  stage.classList.toggle('is-moving', !scene)
  if (scene) { renderSpots(); renderPanel(); startGlimmer(SCENES[scene].img) }
  else { stage.dataset.room = 'off' }
}

function goTo(at) { window.scrollTo({ top: at * window.innerHeight, behavior: 'smooth' }) }

/* ---------- Rendering ---------- */

function applyText() {
  document.documentElement.lang = state.lang
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t) })
  $('langBtn').textContent = state.lang === 'mn' ? 'EN' : 'МН'
  $('backBtn').textContent = t('back')
  renderRail()
  if (state.scene) { renderSpots(); renderPanel() }
}

function renderRail() {
  $('rail').innerHTML = STOPS.map((s, i) =>
    `<button type="button" data-i="${i}" class="${s.scene === state.near ? 'is-on' : ''}"><span>${t(s.label)}</span><i></i></button>`).join('')
  $('rail').querySelectorAll('button').forEach(b => b.addEventListener('click', () => goTo(STOPS[+b.dataset.i].at)))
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
  stage.dataset.view = 'scene'
  stage.dataset.scene = state.scene
  stage.dataset.room = state.room >= 0 ? 'on' : 'off'
  $('floorSwitch').hidden = !(state.scene === 'main' || state.scene === 'upper')
  document.querySelectorAll('#floorSwitch button').forEach(b => b.classList.toggle('is-on', b.dataset.floor === state.scene))
  if (state.scene === 'overview') {
    // the aerial stop shows the key facts instead of rooms
    $('panelKicker').textContent = t('introKicker')
    $('cards').innerHTML = STATS.map(([v, k, kind]) => {
      let val = v
      if (kind === 'area') val = areaText(v)
      if (kind === 'land') val = state.lang === 'mn' ? '0.48 га' : '0.48 ha'
      return `<div class="fact"><b>${val}</b><em>${t(k)}</em></div>`
    }).join('')
    return
  }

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
    $('dThumbs').innerHTML = vs.map((v, n) => `<button type="button" aria-label="${n + 1}"></button>`).join('')
    $('dThumbs').querySelectorAll('button').forEach((b, n) => {
      setBg(b, vs[n], false)
      b.addEventListener('click', () => openLightbox(state.room, n))
    })
  }
  spotsEl.querySelectorAll('.spot').forEach((el, i) => el.classList.toggle('is-on', i === state.room))
}

function selectRoom(i) {
  if (!state.scene) return
  state.room = i
  hideHover()
  renderPanel()
}

/* ---------- Room pictures ---------- */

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
  return s.photo ? [{ photo: s.photo, pano: s.pano, yaw: s.yaw || 0 }, where] : [where]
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

/* ---------- Hover card (mouse only) ---------- */

const hover = $('hovercard')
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
const lockScroll = on => { document.documentElement.style.overflow = on ? 'hidden' : '' }

// Inside a room the picture is larger than the screen and you drag to look
// around it (it also sweeps slowly by itself until you take over).
const look = { x: 50, y: 50, vx: 0, vy: 0, bw: 0, bh: 0, auto: true, drag: null, raf: 0, t0: 0, on: false }
function sizeLook() {
  const W = window.innerWidth, H = window.innerHeight
  // big enough to leave room to look in both directions, never smaller than the screen
  const k = Math.max(1.4 * W / 16, 1.3 * H / 9)
  look.bw = 16 * k; look.bh = 9 * k
  $('lbImg').style.backgroundSize = `${look.bw.toFixed(0)}px ${look.bh.toFixed(0)}px`
}
// True 360°: an equirectangular strip drawn on a WebGL quad. Yaw is unbounded,
// pitch stays inside what the strip covers (it has no straight-up / straight-down).
const pano = {
  on: false, gl: null, prog: null, tex: null, ready: '', yaw: 0, pitch: 0, vy: 0, vp: 0, auto: true, drag: null, fov: 1.2,
  VCOV: Math.PI * (1152 / 2688),          // half of the vertical angle the strip covers
}
function panoInit() {
  if (pano.gl) return true
  const c = $('lbPano')
  const gl = c.getContext('webgl', { antialias: false, alpha: false })
  if (!gl) return false
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o }
  const prog = gl.createProgram()
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p; varying vec2 v; void main(){ v = p; gl_Position = vec4(p, 0., 1.); }'))
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `precision highp float;
    varying vec2 v; uniform sampler2D t; uniform vec2 rot; uniform vec2 tanf; uniform float vcov;
    void main(){
      vec3 d = normalize(vec3(v.x * tanf.x, v.y * tanf.y, -1.));
      float cp = cos(rot.y), sp = sin(rot.y), cy = cos(rot.x), sy = sin(rot.x);
      d = vec3(d.x, d.y * cp - d.z * sp, d.y * sp + d.z * cp);
      d = vec3(d.x * cy - d.z * sy, d.y, d.x * sy + d.z * cy);
      float lon = atan(d.x, -d.z), lat = asin(clamp(d.y, -1., 1.));
      vec2 uv = vec2(fract(lon / 6.2831853 + .5), clamp(.5 - lat / (2. * vcov), .001, .999));
      gl_FragColor = texture2D(t, uv);
    }`))
  gl.linkProgram(prog); gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  pano.tex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, pano.tex)
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  pano.gl = gl; pano.prog = prog
  pano.u = { rot: gl.getUniformLocation(prog, 'rot'), tanf: gl.getUniformLocation(prog, 'tanf'), vcov: gl.getUniformLocation(prog, 'vcov') }
  return true
}
function panoLoad(name) {
  if (pano.ready === name) { $('lbPano').classList.add('is-in'); return }
  const gl = pano.gl, im = new Image()
  const big = gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 4096
  im.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, pano.tex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im)
    pano.ready = name; $('lbPano').classList.add('is-in')
  }
  im.src = `img/${name}${big ? '' : '-m'}.webp`
}
function panoDraw() {
  const c = $('lbPano'), gl = pano.gl
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr)
  if (c.width !== W || c.height !== H) { c.width = W; c.height = H }
  gl.viewport(0, 0, W, H)
  // vertical field of view; narrower when the screen is tall so the room does not bulge
  const fv = W >= H ? 1.2 : 1.36
  const ty = Math.tan(fv / 2), tx = ty * W / H
  const lim = Math.max(0, pano.VCOV - fv / 2 - 0.02)
  pano.pitch = clamp(pano.pitch, -lim, lim)
  pano.fov = fv
  gl.uniform2f(pano.u.rot, pano.yaw, pano.pitch); gl.uniform2f(pano.u.tanf, tx, ty); gl.uniform1f(pano.u.vcov, pano.VCOV)
  if (pano.ready) gl.drawArrays(gl.TRIANGLES, 0, 3)
}
function panoFrame() {
  if (pano.auto) pano.yaw += 0.0016
  else if (!pano.drag) { pano.yaw += pano.vy; pano.pitch += pano.vp; pano.vy *= 0.94; pano.vp *= 0.9 }
  panoDraw()
}
{
  const c = $('lbPano')
  c.addEventListener('pointerdown', e => {
    pano.auto = false
    pano.drag = { x: e.clientX, y: e.clientY }
    pano.vy = pano.vp = 0
    c.setPointerCapture(e.pointerId); lb.classList.add('is-looking')
  })
  c.addEventListener('pointermove', e => {
    const d = pano.drag
    if (!d) return
    const k = pano.fov / c.clientHeight     // radians per pixel: the room follows the finger
    pano.vy = -(e.clientX - d.x) * k; pano.vp = (e.clientY - d.y) * k
    pano.yaw += pano.vy; pano.pitch += pano.vp
    d.x = e.clientX; d.y = e.clientY
  })
  const end = () => { pano.drag = null; lb.classList.remove('is-looking') }
  c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end)
}
function lookFrame(now) {
  if (lb.hidden) { look.raf = 0; return }
  look.raf = requestAnimationFrame(lookFrame)
  if (pano.on) { panoFrame(); return }
  if (!look.on) return
  if (look.auto) {
    look.x = 50 + Math.sin((now - look.t0) / 5200) * 22
  } else if (!look.drag) {
    look.x = clamp(look.x + look.vx, 0, 100); look.y = clamp(look.y + look.vy, 0, 100)
    look.vx *= 0.93; look.vy *= 0.93
  }
  $('lbImg').style.backgroundPosition = `${look.x.toFixed(2)}% ${look.y.toFixed(2)}%`
}
function openLightbox(i, n = 0) {
  lbIndex = i
  const s = SCENES[state.scene].spots[i]
  const img = $('lbImg')
  const v = visuals(s)[n] || visuals(s)[0]
  img.classList.remove('is-in')
  setBg(img, v, true)
  pano.on = !!v.pano && panoInit()
  $('lbPano').hidden = !pano.on
  $('lbPano').classList.remove('is-in')
  if (pano.on) { pano.yaw = v.yaw; pano.pitch = 0; pano.vy = pano.vp = 0; pano.auto = true; panoLoad(v.pano) }
  look.on = !!v.photo && !pano.on  // interior renders can be looked around; scene close-ups stay put
  lb.classList.toggle('can-look', look.on || pano.on)
  lb.querySelector('.lb-hint').textContent = t(pano.on ? 'panoHint' : 'lookHint')
  if (look.on) { sizeLook(); look.x = 50; look.y = 50; look.vx = look.vy = 0; look.auto = true; look.t0 = performance.now() }
  $('lbName').textContent = roomText(s)[0]
  $('lbMeta').textContent = `${areaText(s.area)} · ${roomText(s)[1]}`
  lb.hidden = false
  lockScroll(true)
  if (!look.raf) look.raf = requestAnimationFrame(lookFrame)
  requestAnimationFrame(() => requestAnimationFrame(() => { lb.classList.add('is-on'); img.classList.add('is-in') }))
}
$('lbImg').addEventListener('pointerdown', e => {
  if (!look.on) return
  look.auto = false
  look.drag = { x: e.clientX, y: e.clientY, px: look.x, py: look.y, lx: e.clientX, ly: e.clientY }
  $('lbImg').setPointerCapture(e.pointerId)
  lb.classList.add('is-looking')
})
$('lbImg').addEventListener('pointermove', e => {
  const d = look.drag
  if (!d) return
  const rx = Math.max(1, look.bw - window.innerWidth), ry = Math.max(1, look.bh - window.innerHeight)
  look.x = clamp(d.px - (e.clientX - d.x) / rx * 100, 0, 100)
  look.y = clamp(d.py - (e.clientY - d.y) / ry * 100, 0, 100)
  look.vx = -(e.clientX - d.lx) / rx * 100; look.vy = -(e.clientY - d.ly) / ry * 100
  d.lx = e.clientX; d.ly = e.clientY
})
const endLook = () => { look.drag = null; lb.classList.remove('is-looking') }
$('lbImg').addEventListener('pointerup', endLook)
$('lbImg').addEventListener('pointercancel', endLook)
function closeLightbox() {
  lb.classList.remove('is-on')
  lockScroll(false)
  setTimeout(() => { lb.hidden = true }, 350)
}
function stepLightbox(d) {
  const n = SCENES[state.scene].spots.length
  const i = (lbIndex + d + n) % n
  state.room = i; renderPanel(); openLightbox(i)
}

/* ---------- Contact ---------- */

const modal = $('modal')
let pitch = false
function openModal(asPitch = false) {
  pitch = asPitch === true || stage.classList.contains('outro-on')
  $('modalTitle').textContent = t(pitch ? 'pitchTitle' : 'modalTitle')
  $('form').querySelector('[data-t="fNote"]').textContent = t(pitch ? 'pitchNote' : 'fNote')
  $('form').querySelector('button').textContent = t(pitch ? 'pitchSend' : 'fSend')
  $('modalDone').textContent = t(pitch ? 'pitchDone' : 'fDone')
  document.querySelector('.modal-demo').hidden = pitch
  $('modalDirect').hidden = !pitch
  const s = state.room >= 0 && state.scene ? SCENES[state.scene].spots[state.room] : null
  $('modalSub').textContent = pitch ? t('pitchSub') : s ? `${t('modalSubRoom')} ${roomText(s)[0]}` : t('modalSubNone')
  $('form').hidden = false; $('modalDone').hidden = true
  modal.hidden = false
  lockScroll(true)
  requestAnimationFrame(() => modal.classList.add('is-on'))
}
function closeModal() { modal.classList.remove('is-on'); lockScroll(false); setTimeout(() => { modal.hidden = true }, 300) }

/* ---------- Life: shimmering lights ---------- */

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

$('brand').addEventListener('click', () => goTo(0))
$('enterBtn').addEventListener('click', () => goTo(STOPS[1].at))
document.querySelectorAll('#floorSwitch button').forEach(b => b.addEventListener('click', () => { state.floor = b.dataset.floor }))
$('backBtn').addEventListener('click', () => { state.room = -1; renderPanel() })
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
$('form').addEventListener('submit', async e => {
  e.preventDefault()
  const f = $('form'), done = $('modalDone')
  if (!pitch) { f.hidden = true; done.hidden = false; return }   // the villa's own form is a prop
  // the studio's form is real: it goes to the studio inbox
  const btn = f.querySelector('button'), d = new FormData(f)
  if (d.get('_honey')) return
  btn.disabled = true; btn.textContent = t('pitchSending')
  let ok = false
  try {
    const r = await fetch('https://formsubmit.co/ajax/lhagvajavproo@gmail.com', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: 'Вилла демо: шинэ хүсэлт', _template: 'table', Нэр: d.get('name'), Утас: d.get('phone'), Тайлбар: d.get('note'), Хуудас: location.href }),
    })
    ok = r.ok && String((await r.json()).success) === 'true'
  } catch (_) {}
  btn.disabled = false; btn.textContent = t('pitchSend')
  done.textContent = t(ok ? 'pitchDone' : 'pitchFail')
  f.hidden = true; done.hidden = false
  if (ok) f.reset()
})
$('outCta').addEventListener('click', () => openModal(true))

$('langBtn').addEventListener('click', () => {
  state.lang = state.lang === 'mn' ? 'en' : 'mn'; localStorage_set('lang', state.lang); applyText()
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
// Vertical swipes are left alone: they scroll the journey.
let drag = null
canvas.addEventListener('pointerdown', e => {
  if (e.target.closest('.spot') || !state.scene || geo.w <= stage.clientWidth + 1) return
  drag = { x: e.clientX, pan: state.userPan }
})
window.addEventListener('pointermove', e => {
  if (!drag) return
  state.userPan = clamp(drag.pan - (e.clientX - drag.x) / geo.w, -0.5, 0.5)
})
window.addEventListener('pointerup', () => { drag = null })
window.addEventListener('pointercancel', () => { drag = null })

window.addEventListener('resize', () => { snapNext = true; if (!lb.hidden && look.on) sizeLook() })
// Focusing an off-screen hotspot must not scroll the stage sideways.
stage.addEventListener('scroll', () => { stage.scrollLeft = 0; stage.scrollTop = 0 })

/* ---------- Start ---------- */

function start() {
  $('spacer').style.height = `calc(${(TOTAL + 1) * 100}vh)`
  // deep links: #main, #rooftop
  const stop = STOPS.find(s => s.scene === location.hash.slice(1))
  if (stop) window.scrollTo(0, stop.at * window.innerHeight)
  Object.values(SCENES).forEach(sc => loadStill(sc.img))
  setLayer(0, 'overview', 1)
  applyText()
  setScene('overview')
  requestAnimationFrame(frame)
  // the film is needed as soon as the visitor scrolls
  const idle = window.requestIdleCallback || (fn => setTimeout(fn, 500))
  idle(pumpFilm)
}
start()
