import { Link } from 'react-router'
import { ctaBottom } from '../content/home.ts'

// Blue "Let's build your next project together" band, shared by several pages.
function CtaBand() {
  return (
    <section className="cta-final">
      <div className="container cta-grid">
        <div>
          <h2>{ctaBottom.title}</h2>
          <p>{ctaBottom.text}</p>
        </div>
        <Link to={ctaBottom.primary.to} className="btn mark cta-btn">{ctaBottom.primary.label}</Link>
      </div>
    </section>
  )
}

export default CtaBand
