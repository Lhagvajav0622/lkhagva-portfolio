import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../LangContext'
import './DugtuiFilm.css'

// Scroll-scrubbed film: a short generated clip of the Dugtui envelope opening,
// stored as an image sequence and drawn to a canvas. Scrolling down plays it
// forward, scrolling up plays it back. An image sequence is used instead of a
// <video> because seeking video on scroll stutters on phones.

const BASE = import.meta.env.BASE_URL
const FRAME_COUNT = 66
const frameSrc = i => `${BASE}scroll/dugtui/f${String(i).padStart(2, '0')}.webp`

// Real usage figures as of 1 Dec 2026. Update by hand when they change.
const STATS = [
  { value: '220K+', en: 'trees created', mn: 'гацуур үүссэн' },
  { value: '913K+', en: 'letters written', mn: 'захидал бичигдсэн' },
  { value: '6.6K', en: 'new trees a day', mn: 'шинэ гацуур өдөрт' },
]

const TEXT = {
  en: {
    kicker: 'Featured product',
    title: 'Dugtui',
    lines: ['Send a letter to someone you love.', 'They tap the envelope and it opens with music and effects.'],
    view: 'View case study',
    hint: 'Scroll to open',
  },
  mn: {
    kicker: 'Онцлох бүтээгдэхүүн',
    title: 'Дугтуй',
    lines: ['Хайртай хүндээ захидал илгээ.', 'Дугтуйг дарахад хөгжимтэй, эффекттэй захидал нээгдэнэ.'],
    view: 'Дэлгэрэнгүй үзэх',
    hint: 'Гүйлгээд нээгээрэй',
  },
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const span = (v, a, b) => clamp((v - a) / (b - a))

export default function DugtuiFilm() {
  const { lang } = useLang()
  const tx = TEXT[lang] || TEXT.en
  const rootRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const ctx = canvas.getContext('2d')
    const frames = new Array(FRAME_COUNT)
    let wanted = 0
    let drawn = -1
    let raf = 0
    let started = false

    const draw = () => {
      // Draw the wanted frame, or the nearest earlier one that has loaded.
      let i = wanted
      while (i > 0 && !(frames[i] && frames[i].complete && frames[i].naturalWidth)) i--
      const img = frames[i]
      if (!img || !img.complete || !img.naturalWidth || i === drawn) return
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      drawn = i
    }

    const load = () => {
      if (started) return
      started = true
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => { if (i <= wanted) draw() }
        img.src = frameSrc(i)
        frames[i] = img
      }
    }

    const update = () => {
      raf = 0
      const rect = root.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      if (total <= 0) return
      const p = clamp(-rect.top / total)
      root.style.setProperty('--p', p.toFixed(4))
      root.dataset.step = p > 0.72 ? '2' : p > 0.3 ? '1' : '0'
      wanted = Math.round(span(p, 0.05, 0.78) * (FRAME_COUNT - 1))
      draw()
    }

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }

    // Start loading the frames a screen before the section arrives.
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { load(); io.disconnect() }
    }, { rootMargin: '100% 0px' })
    io.observe(root)

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="dfilm" ref={rootRef} data-step="0" aria-label={tx.title}>
      <div className="dfilm-stage">
        <div className="dfilm-inner">
          <div className="dfilm-text">
            <span className="dfilm-kicker">{tx.kicker}</span>
            <h2 className="dfilm-title">{tx.title}</h2>
            <p className="dfilm-line" data-i="0">{tx.lines[0]}</p>
            <p className="dfilm-line" data-i="1">{tx.lines[1]}</p>
            <div className="dfilm-end">
              <ul className="dfilm-stats">
                {STATS.map(st => (
                  <li key={st.value}><b>{st.value}</b><span>{st[lang] || st.en}</span></li>
                ))}
              </ul>
              <Link className="dfilm-link" to="/project/dugtui">{tx.view} <span aria-hidden="true">↗</span></Link>
            </div>
          </div>

          <div className="dfilm-visual">
            <canvas ref={canvasRef} width="800" height="600" className="dfilm-canvas" aria-hidden="true" />
            <span className="dfilm-hint" aria-hidden="true">{tx.hint} ↓</span>
          </div>
        </div>
      </div>
    </section>
  )
}
