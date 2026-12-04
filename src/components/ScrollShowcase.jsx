import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../LangContext'
import './ScrollShowcase.css'

// Scroll-driven showcase: the section is several screens tall and its inner
// stage stays pinned while the page scrolls. Scroll progress (0..1) drives
// everything: the browser frame grows, the page turns dark, and the project
// screenshots wipe in one after another.

const BASE = import.meta.env.BASE_URL

const SLIDES = [
  {
    slug: 'dugtui',
    url: 'dugtui.app',
    img: 'projects/dugtui/slide-1.jpg',
    en: { title: 'Dugtui', desc: 'Digital letters with music and effects.' },
    mn: { title: 'Дугтуй', desc: 'Хөгжимтэй, эффекттэй цахим захидал.' },
    // Real usage figures as of 1 Dec 2026. Update by hand when they change.
    stats: [
      { value: '220K+', en: 'trees created', mn: 'гацуур үүссэн' },
      { value: '913K+', en: 'letters written', mn: 'захидал бичигдсэн' },
      { value: '6.6K', en: 'new trees a day', mn: 'шинэ гацуур өдөрт' },
    ],
  },
  {
    slug: 'sparta-fitness',
    url: 'sparta-fitness.vercel.app',
    img: 'projects/sparta/slide-1.jpg',
    en: { title: 'Sparta Fitness', desc: 'Gym website with QR check-in and QPay.' },
    mn: { title: 'Sparta Fitness', desc: 'QR нэвтрэлт, QPay төлбөртэй фитнесийн сайт.' },
  },
  {
    slug: 'kinohub',
    url: 'odotkino',
    img: 'projects/kinohub/web-1.jpg',
    en: { title: 'Odot Kino', desc: 'Streaming for Mongolian films.' },
    mn: { title: 'Одот Кино', desc: 'Монгол кино үзэх стриминг платформ.' },
  },
]

const TEXT = {
  en: { kicker: 'Selected work', intro: 'Keep scrolling', introSub: 'Three products I designed and built.', view: 'View case study' },
  mn: { kicker: 'Онцлох ажлууд', intro: 'Доош гүйлгээрэй', introSub: 'Миний дизайн хийж, хөгжүүлсэн гурван бүтээгдэхүүн.', view: 'Дэлгэрэнгүй үзэх' },
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
// Progress of v inside [a, b], clamped to 0..1
const span = (v, a, b) => clamp((v - a) / (b - a))
const ease = t => 1 - Math.pow(1 - t, 3)

const GROW_END = 0.22 // share of the scroll spent growing the frame

export default function ScrollShowcase() {
  const { lang } = useLang()
  const tx = TEXT[lang] || TEXT.en
  const rootRef = useRef(null)
  const slideRefs = useRef([])
  const capRefs = useRef([])
  const urlRefs = useRef([])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let raf = 0

    const update = () => {
      raf = 0
      const rect = root.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      if (total <= 0) return
      const p = clamp(-rect.top / total)

      const grow = ease(span(p, 0, GROW_END))
      root.style.setProperty('--grow', grow.toFixed(4))
      root.style.setProperty('--p', p.toFixed(4))

      // The slides share the scroll that is left after the frame has grown.
      const n = SLIDES.length
      const local = span(p, GROW_END, 1) * n // 0..n
      const current = Math.min(n - 1, Math.floor(local))

      SLIDES.forEach((_, i) => {
        // Slide i wipes in during the last 35% of slide i-1's share.
        const enter = i === 0 ? 1 : ease(span(local, i - 0.35, i))
        const el = slideRefs.current[i]
        if (el) {
          el.style.clipPath = `inset(${((1 - enter) * 100).toFixed(2)}% 0 0 0)`
          const img = el.firstChild
          // Slow drift inside the frame while its slide is on screen.
          const drift = clamp(local - i, -1, 1)
          if (img) img.style.transform = `scale(1.08) translateY(${(-drift * 3).toFixed(2)}%)`
        }
        const on = i === current && grow > 0.6
        capRefs.current[i]?.classList.toggle('is-on', on)
        urlRefs.current[i]?.classList.toggle('is-on', i === current)
      })
    }

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="sshow" ref={rootRef} aria-label={tx.kicker}>
      <div className="sshow-stage">
        <div className="sshow-dark" aria-hidden="true" />

        <div className="sshow-intro">
          <span className="sshow-kicker">{tx.kicker}</span>
          <h2 className="sshow-intro-title">{tx.intro}</h2>
          <p className="sshow-intro-sub">{tx.introSub}</p>
        </div>

        <div className="sshow-frame">
          <div className="sshow-bar">
            <span className="sshow-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="sshow-url">
              {SLIDES.map((s, i) => (
                <span key={s.slug} ref={el => (urlRefs.current[i] = el)} className={i === 0 ? 'is-on' : ''}>{s.url}</span>
              ))}
            </span>
          </div>
          <div className="sshow-screen">
            {SLIDES.map((s, i) => (
              <div className="sshow-slide" key={s.slug} ref={el => (slideRefs.current[i] = el)}>
                <img src={`${BASE}${s.img}`} alt={(s[lang] || s.en).title} loading={i === 0 ? 'eager' : 'lazy'} />
              </div>
            ))}
          </div>
        </div>

        <div className="sshow-caps">
          {SLIDES.map((s, i) => {
            const c = s[lang] || s.en
            return (
              <div className="sshow-cap" key={s.slug} ref={el => (capRefs.current[i] = el)}>
                <span className="sshow-num">0{i + 1} / 0{SLIDES.length}</span>
                <h3 className="sshow-title">{c.title}</h3>
                <p className="sshow-desc">{c.desc}</p>
                {s.stats && (
                  <ul className="sshow-stats">
                    {s.stats.map(st => (
                      <li key={st.value}><b>{st.value}</b><span>{st[lang] || st.en}</span></li>
                    ))}
                  </ul>
                )}
                <Link className="sshow-link" to={`/project/${s.slug}`}>{tx.view} <span aria-hidden="true">↗</span></Link>
              </div>
            )
          })}
        </div>

        <div className="sshow-progress" aria-hidden="true"><span /></div>
      </div>
    </section>
  )
}
