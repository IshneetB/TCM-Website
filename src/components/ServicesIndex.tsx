import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { serviceAreas } from '../content/services.ts'

// Four service areas as tabs. The panel shows every service in the area and
// one call to action that opens the Contact form with that area preselected.
function ServicesIndex() {
  const [i, setI] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const area = serviceAreas[i]
  const first = useRef(true)
  const [pill, setPill] = useState<CSSProperties>({ opacity: 0 })

  // Measure the chosen tab so the highlight can glide to it
  useLayoutEffect(() => {
    const measure = () => {
      const b = refs.current[i]
      if (b) setPill({ width: b.offsetWidth, height: b.offsetHeight, transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)` })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [i])

  useEffect(() => {
    if (first.current) { first.current = false; return }
    refs.current[i]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }, [i])

  const onKey = (e: KeyboardEvent) => {
    const last = serviceAreas.length - 1
    const next =
      e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? last : null
    if (next === null) return
    e.preventDefault()
    const n = (next + serviceAreas.length) % serviceAreas.length
    setI(n)
    refs.current[n]?.focus()
  }

  return (
    <div className="svc-index">
      <div className="svc-tabs" role="tablist" aria-label="Service areas" onKeyDown={onKey}>
        <span className="svc-pill" style={pill} aria-hidden="true" />
        {serviceAreas.map((a, k) => (
          <button
            key={a.id}
            ref={(el) => { refs.current[k] = el }}
            role="tab"
            id={`${id}-t${k}`}
            aria-selected={k === i}
            aria-controls={`${id}-panel`}
            tabIndex={k === i ? 0 : -1}
            onClick={() => setI(k)}
          >
            {a.name}
            <span className="svc-count">{a.items.length}</span>
          </button>
        ))}
      </div>

      <div className="svc-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-t${i}`} key={area.id}>
        <img src={area.image} alt="" className="svc-photo" loading="lazy" style={{ objectPosition: area.imagePosition }} />
        <div className="svc-panel-body">
          <h3>{area.name}</h3>
          <p className="svc-summary">{area.summary}</p>
          <ul className="svc-names">
            {area.items.map((it) => (
              <li key={it.title}>{it.title}</li>
            ))}
          </ul>
          <div className="svc-actions">
            <Link to={`/contact?service=${area.id}`} className="btn">{area.cta}</Link>
            <Link to="/services" className="btn outline">All services</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServicesIndex
