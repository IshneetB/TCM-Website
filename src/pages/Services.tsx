import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'
import CtaBand from '../components/CtaBand.tsx'
import { serviceAreas } from '../content/services.ts'
import { at, useReveal } from '../hooks/useReveal.ts'
import './Services.css'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Services() {
  const { hash } = useLocation()
  const [landed, setLanded] = useState('')
  const ref = useReveal<HTMLDivElement>()

  // Smooth-scroll to an area (ease handled by the browser), then draw the
  // yellow dash under its heading so the eye knows where it landed.
  const goTo = (id: string, smooth = true) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: smooth && !reduceMotion() ? 'smooth' : 'auto', block: 'start' })
    setLanded('')
    requestAnimationFrame(() => setLanded(id))
  }

  const onJump = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    history.replaceState(null, '', `#${id}`)
    goTo(id)
  }

  // Arriving from another page with a #hash (e.g. /services#inspection)
  useEffect(() => {
    if (hash) goTo(hash.slice(1), false)
  }, [hash])

  return (
    <div className="page services-page" ref={ref}>
      {/* Intro + jump links to each area */}
      <section className="sec">
        <div className="container svc-intro">
          <div>
            <h2 data-reveal="up">What we do</h2>
            <p className="lede" data-reveal="up" style={at(1)}>
              TCM, LLC is a small, rapidly growing certified DBE and SWaM firm located in Northern
              Virginia. We serve public and private owners and contractors in construction,
              construction management and inspection, specializing in highway and transportation
              infrastructure projects.
            </p>
            <p className="lede" data-reveal="up" style={at(2)}>
              Our experienced project management team is focused on delivering your project on time,
              on budget, regulatory compliant and to the highest quality, with processes that support
              effective decision-making throughout the project.
            </p>
          </div>
          <nav className="svc-jump" aria-label="Service areas" data-reveal="up" style={at(2)}>
            <p>Jump to</p>
            {serviceAreas.map((a) => (
              <a key={a.id} href={`#${a.id}`} onClick={(e) => onJump(e, a.id)}>
                {a.name}
                <span className="svc-count">{a.items.length}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* One section per area, alternating sides */}
      {serviceAreas.map((a, i) => (
        <section key={a.id} id={a.id} className={`sec svc-area${i % 2 === 0 ? ' concrete' : ''}${landed === a.id ? ' is-landed' : ''}`}>
          <div className={`container svc-area-grid${i % 2 === 1 ? ' flip' : ''}`}>
            <div className="svc-area-media" data-reveal="wipe">
              <img src={a.image} alt="" className="svc-area-img" loading="lazy" style={{ objectPosition: a.imagePosition }} />
            </div>
            <div>
              <h2 data-reveal="up">{a.name}</h2>
              <p className="lede" data-reveal="up" style={at(1)}>{a.summary}</p>
              <ul className="svc-items">
                {a.items.map((it, k) => (
                  <li key={it.title} data-reveal="up" style={at(Math.min(k + 2, 6))}>
                    <strong>{it.title}</strong>
                    <span>{it.text}</span>
                  </li>
                ))}
              </ul>
              <div data-reveal="up" style={at(3)}>
                <Link to={`/contact?service=${a.id}`} className="btn svc-area-cta">{a.cta}</Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand />
    </div>
  )
}

export default Services
