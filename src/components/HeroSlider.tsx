import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { hero } from '../content/home.ts'

const DURATION = 6000

// Headline words rise one after another (screen readers get the plain text)
function Words({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, k) => (
          <span key={k}>
            <span className="word" style={{ '--i': k } as CSSProperties}>{w}</span>
            {k < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </>
  )
}

// Crossfading hero. Labeled tabs pick a slide; the active tab's yellow line
// shows time until the next slide. Pauses on hover/focus; no autoplay when
// the visitor prefers reduced motion.
function HeroSlider() {
  const slides = hero.slides
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useRef(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (paused || reduced.current) return
    const id = setTimeout(() => setI((x) => (x + 1) % slides.length), DURATION)
    return () => clearTimeout(id)
  }, [i, paused, slides.length])

  const s = slides[i]

  return (
    <section
      className={`hero${paused ? ' is-paused' : ''}${reduced.current ? ' is-static' : ''}`}
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((sl, idx) => (
        <img
          key={sl.image}
          src={sl.image}
          alt={idx === i ? sl.alt : ''}
          className={`hero-bg${idx === i ? ' on' : ''}`}
          fetchPriority={idx === 0 ? 'high' : 'auto'}
          loading={idx === 0 ? 'eager' : 'lazy'}
        />
      ))}

      <div className="container hero-body">
        <div className="hero-copy" key={i} aria-live="polite">
          {i === 0 ? <h1><Words text={s.title} /></h1> : <p className="hero-title"><Words text={s.title} /></p>}
          <p className="hero-text">{s.text}</p>
        </div>
        <div className="hero-btns">
          <Link to={hero.primaryButton.to} className="btn mark">{hero.primaryButton.label}</Link>
          <Link to={hero.secondaryButton.to} className="btn ghost">{hero.secondaryButton.label}</Link>
        </div>

        <div className="hero-tabs" role="group" aria-label="Choose a slide">
          {slides.map((sl, idx) => (
            <button
              key={sl.title}
              type="button"
              className={idx === i ? 'on' : ''}
              aria-current={idx === i}
              aria-label={`Show slide ${idx + 1}: ${sl.title}`}
              onClick={() => setI(idx)}
            >
              <span className="track"><span className="fill" style={{ animationDuration: `${DURATION}ms` }} /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSlider
