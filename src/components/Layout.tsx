import { useEffect, useState } from 'react'
import Icon from './Icon.tsx'
import BackToTop from './BackToTop.tsx'
import { Link, NavLink, Outlet, useLocation } from 'react-router'

// Contact us is the button at the right of the header, so it isn't repeated in the menu
const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/services', label: 'Services' },
]

const footerLinks = [...links, { to: '/contact', label: 'Contact us' }]

const titles: Record<string, string> = {
  '/about': 'About us',
  '/services': 'Services',
  '/contact': 'Contact us',
}

const year = new Date().getFullYear()

function Layout() {
  const { pathname, hash } = useLocation()
  const title = titles[pathname.replace(/\/$/, '')] ?? 'Home'
  const isHome = title === 'Home'

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    // Pages linked with a #section scroll themselves to it
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="sitebar">
          <div className="sitebar-inner">
            <Link to="/" className="logo">
              <img src="/logo.png" alt="TCM" />
              <span className="logo-tagline">
                Technology and Construction
                <br />
                Management, LLC
              </span>
            </Link>
            <nav aria-label="Main">
              {links.map(({ to, label }) => (
                <NavLink key={to} to={to}>
                  {label}
                </NavLink>
              ))}
            </nav>
            <div className="sitebar-right">
            <div className="contacts">
              <a href="tel:+17036468839" className="contact" title="Call 703.646.8839" aria-label="Call 703.646.8839">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  <path d="M15 7a2 2 0 0 1 2 2M15 3a6 6 0 0 1 6 6" />
                </svg>
                <span>703.646.8839</span>
              </a>
              <a href="mailto:info@tech-cm.com" className="contact" title="Email Info@Tech-Cm.Com" aria-label="Email Info@Tech-Cm.Com">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 9l9-6 9 6v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 9l9 6 9-6M3 20l6.5-7M21 20l-6.5-7" />
                </svg>
                <span>Info@Tech-Cm.Com</span>
              </a>
            </div>
            <NavLink to="/contact" className="cta">
              Contact us
            </NavLink>
            </div>
          </div>
        </div>
      </header>

      {!isHome && (
        <div className="banner route-in" key={`b-${pathname}`}>
          <div className="container page-title">
            <h1>{title}</h1>
          </div>
        </div>
      )}
      <main key={pathname} className={`route-in ${pathname.startsWith('/contact') ? 'container wide' : 'home-main'}`}>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link to="/" className="logo footer-logo" aria-label="TCM home">
              <img src="/logo.png" alt="TCM" />
              <span className="logo-tagline">
                Technology and Construction
                <br />
                Management, LLC
              </span>
            </Link>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {footerLinks.map(({ to, label }) => (
              <Link key={to} to={to}>{label}</Link>
            ))}
          </nav>
          <div className="footer-contact">
            <a href="tel:+17036468839"><Icon name="phone" size={16} />703.646.8839</a>
            <a href="mailto:info@tech-cm.com"><Icon name="mail" size={16} />info@tech-cm.com</a>
          </div>
        </div>
        <p className="footer-legal">© {year} Technology and Construction Management, LLC. Northern Virginia.</p>
      </footer>
      <BackToTop />
    </>
  )
}

export default Layout
