import { Link } from 'react-router'
import HeroSlider from '../components/HeroSlider.tsx'
import ServicesIndex from '../components/ServicesIndex.tsx'
import LaneLine from '../components/LaneLine.tsx'
import Icon from '../components/Icon.tsx'
import CtaBand from '../components/CtaBand.tsx'
import { at, useReveal } from '../hooks/useReveal.ts'
import * as c from '../content/home.ts'

function Home() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div className="page home" ref={ref}>
      <HeroSlider />

      {/* Credentials: slide in one after another just after the hero */}
      <section className="creds" aria-label="Credentials">
        <ul className="container">
          {c.credentials.map((x, i) => (
            <li key={x.text} data-reveal="up" style={at(i)}><Icon name={x.icon} size={22} />{x.text}</li>
          ))}
        </ul>
      </section>

      <div className="road">
        <LaneLine />

        {/* Safety and quality */}
        <section className="sec">
          <div className="container split">
            <div className="split-media" data-reveal="wipe">
              <img src={c.features.image} alt={c.features.alt} className="split-img" loading="lazy" />
            </div>
            <div>
              <h2 data-reveal="up">{c.features.title}</h2>
              <p className="lede" data-reveal="up" style={at(1)}>{c.features.text}</p>
              <ul className="feat-grid">
                {c.features.items.map((f, i) => (
                  <li key={f.title} className="feat" data-reveal="up" style={at(i + 2)}>
                    <span className="feat-icon"><Icon name={f.icon} size={22} /></span>
                    <div>
                      <h3>{f.title}</h3>
                      <p>{f.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="sec concrete" id="services">
          <div className="container">
            <div className="sec-head">
              <h2 data-reveal="up">{c.services.title}</h2>
              <p className="lede" data-reveal="up" style={at(1)}>{c.services.text}</p>
            </div>
            <div data-reveal="up" style={at(2)}>
              <ServicesIndex />
            </div>
          </div>
        </section>

        {/* Working process: the lane line paints across; each stop fades in as the line reaches it */}
        <section className="sec asphalt">
          <div className="container">
            <h2 data-reveal="up">{c.process.title}</h2>
            <ol className="steps" data-reveal="draw">
              {c.process.steps.map((s, i) => (
                <li key={s} style={at(i)}><b>{i + 1}</b><h3>{s}</h3></li>
              ))}
            </ol>
          </div>
        </section>

        {/* Recent work */}
        <section className="sec">
          <div className="container">
            <div className="sec-head">
              <h2 data-reveal="up">{c.work.title}</h2>
            </div>
            <div className="work">
              {c.work.items.map((w, i) => (
                <figure key={w.title} className="work-item">
                  <div className="work-img" data-reveal="wipe" style={at(i)}><img src={w.image} alt={w.alt} loading="lazy" /></div>
                  <figcaption data-reveal="up" style={at(i + 1)}>
                    <span>{w.type}</span>
                    <strong>{w.title}</strong>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section className="sec concrete">
          <div className="container commit">
            <h2 data-reveal="up">{c.commitment.title}</h2>
            <div data-reveal="up" style={at(1)}>
              <p className="lede">{c.commitment.text}</p>
              <Link to={c.commitment.button.to} className="btn">{c.commitment.button.label}</Link>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="sec">
          <div className="container">
            <div className="sec-head">
              <h2 data-reveal="up">{c.testimonials.title}</h2>
            </div>
            <div className="quotes">
              {c.testimonials.items.map((t, i) => (
                <figure key={t.name} className="quote" data-reveal="up" style={at(i)}>
                  <blockquote>
                    <span className="qm open" aria-hidden="true">“</span>
                    <p>{t.quote}</p>
                  </blockquote>
                  <div className="quote-foot">
                    <figcaption>— {t.name}</figcaption>
                    <span className="qm close" aria-hidden="true">”</span>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </div>

      <CtaBand />
    </div>
  )
}

export default Home
