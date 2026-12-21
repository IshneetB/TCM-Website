import Icon from '../components/Icon.tsx'
import CtaBand from '../components/CtaBand.tsx'
import { at, useReveal } from '../hooks/useReveal.ts'
import * as c from '../content/about.ts'

function About() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div className="page about-page" ref={ref}>
      {/* Intro */}
      <section className="sec">
        <div className="container split">
          <div>
            <h2 data-reveal="up">{c.intro.title}</h2>
            {c.intro.text.map((t, i) => (
              <p key={t} className="lede" data-reveal="up" style={at(i + 1)}>{t}</p>
            ))}
          </div>
          <div className="split-media" data-reveal="wipe" style={at(1)}>
            <img src={c.intro.image} alt={c.intro.alt} className="split-img" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="sec concrete">
        <div className="container">
          <div className="sec-head">
            <h2 data-reveal="up">{c.credentials.title}</h2>
          </div>
          <ul className="cred-grid">
            {c.credentials.items.map((x, i) => (
              <li key={x.title} data-reveal="up" style={at(i)}>
                <span className="feat-icon"><Icon name={x.icon} size={22} /></span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Philosophy and values */}
      <section className="sec asphalt">
        <div className="container philosophy">
          <div>
            <h2 data-reveal="up">{c.philosophy.title}</h2>
            <p className="lede" data-reveal="up" style={at(1)}>{c.philosophy.text}</p>
            <p className="tagline" data-reveal="up" style={at(2)}>{c.tagline}</p>
          </div>
          <ul className="value-list">
            {c.philosophy.values.map((v, i) => (
              <li key={v.title} data-reveal="up" style={at(i + 1)}><Icon name={v.icon} size={26} /><span>{v.title}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}

export default About
