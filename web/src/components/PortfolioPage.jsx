import { useEffect, useState } from 'react'
import WorldGlobe from './WorldGlobe'
import './PortfolioPage.css'

const SERVICES = [
  {
    id: 'gestion',
    index: '01',
    title: 'Sistemas a medida',
    text: 'Una idea concreta, convertida en un sistema pensado para quien lo va a usar.',
  },
  {
    id: 'escritorio',
    index: '02',
    title: 'Aplicaciones de escritorio',
    text: 'Programas para Windows, instalables y listos para el uso diario.',
  },
  {
    id: 'movil',
    index: '03',
    title: 'Aplicaciones móviles',
    text: 'La misma idea, en el teléfono, lista para usarse donde haga falta.',
  },
  {
    id: 'comercial',
    index: '04',
    title: 'Presencia en la web',
    text: 'Una presencia en la web, con identidad propia, para mostrar el trabajo y recibir consultas.',
  },
]

const STEPS = [
  {
    index: '01',
    title: 'Descubrimiento',
    text: 'Se escucha la idea: quién la va a usar y qué tiene que lograr la primera versión.',
  },
  {
    index: '02',
    title: 'Alcance',
    text: 'Se define la primera versión y la plataforma: web, escritorio, móvil o las tres.',
  },
  {
    index: '03',
    title: 'Desarrollo',
    text: 'El sistema se construye por etapas, con avances que ya se pueden probar.',
  },
  {
    index: '04',
    title: 'Puesta en marcha',
    text: 'Queda un producto en uso, con una base clara para seguir creciendo.',
  },
]

function ServiceArt({ id }) {
  if (id === 'escritorio') {
    return (
      <svg className="service-art" viewBox="0 0 140 78" aria-hidden="true">
        <rect x="18" y="8" width="104" height="52" rx="8" />
        <path d="M52 68h36M70 60v8" />
      </svg>
    )
  }
  if (id === 'movil') {
    return (
      <svg className="service-art" viewBox="0 0 140 78" aria-hidden="true">
        <rect x="54" y="6" width="32" height="66" rx="8" />
        <path d="M64 14h12" />
      </svg>
    )
  }
  if (id === 'comercial') {
    return (
      <svg className="service-art" viewBox="0 0 140 78" aria-hidden="true">
        <path d="M18 50 70 16l52 34" />
        <path d="M32 46v22h76V46" />
        <path d="M62 68V50h16v18" />
      </svg>
    )
  }
  return (
    <svg className="service-art" viewBox="0 0 140 78" aria-hidden="true">
      <rect x="10" y="14" width="52" height="50" rx="8" />
      <rect x="74" y="14" width="56" height="20" rx="6" />
      <rect x="74" y="44" width="56" height="20" rx="6" />
    </svg>
  )
}

const NAV = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'contacto', label: 'Contacto' },
]

export default function PortfolioPage({ profile }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const [toastMessage, setToastMessage] = useState('')
  const year = new Date().getFullYear()

  useEffect(() => {
    document.title = 'Tu idea digital — JRNCarrizo'
  }, [])

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['inicio', ...NAV.map((item) => item.id)]
    function markSection() {
      const line = window.scrollY + 96
      let current = ids[0]
      for (const id of ids) {
        const node = document.getElementById(id)
        if (node && node.offsetTop <= line) current = id
      }
      setActiveSection(current)
    }
    markSection()
    window.addEventListener('scroll', markSection, { passive: true })
    return () => window.removeEventListener('scroll', markSection)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  function showToast(message) {
    setToastMessage(message)
    window.setTimeout(() => setToastMessage(''), 2200)
  }

  function goTo(id) {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const whatsappHref = profile.whatsapp
    ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent('Hola, quiero conversar sobre un desarrollo de software.')}`
    : `mailto:${profile.email || ''}`

  return (
    <div className="firm">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      {toastMessage && <div className="toast" role="status">{toastMessage}</div>}

      <header className={`topbar${scrolled ? ' is-scrolled' : ''}`}>
        <div className="topbar__inner">
          <a className="logo" href="#inicio" onClick={(event) => { event.preventDefault(); goTo('inicio') }}>
            <span className="logo__mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8.25" />
                <ellipse cx="12" cy="12" rx="3.4" ry="8.25" />
                <path d="M4 12h16" />
                <path d="M5.2 8.4c2.1 1.1 4.4 1.6 6.8 1.6s4.7-.5 6.8-1.6" />
                <path d="M5.2 15.6c2.1-1.1 4.4-1.6 6.8-1.6s4.7.5 6.8 1.6" />
              </svg>
            </span>
            <span className="logo__text">
              <span className="logo__name">Tu idea digital</span>
              <span className="logo__sub">JRNCarrizo</span>
            </span>
          </a>

          <nav className="topnav" aria-label="Secciones">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'is-active' : ''}
                onClick={(event) => { event.preventDefault(); goTo(item.id) }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="topbar__end">
            <a className="cta cta--nav" href={whatsappHref} target="_blank" rel="noreferrer">
              <span>Reunión</span>
              <i aria-hidden="true">→</i>
            </a>
            <button
              type="button"
              className={`nav-toggle${menuOpen ? ' is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="drawer">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(event) => { event.preventDefault(); goTo(item.id) }}>
              {item.label}
            </a>
          ))}
          <a href={whatsappHref} target="_blank" rel="noreferrer">Solicitar reunión</a>
        </div>
      )}

      <main id="contenido">
        <section className="hero-stage" id="inicio">
          <div className="hero">
            <div className="hero__copy">
              <p className="kicker">Desarrollo de software</p>
              <h1>Cualquier idea, hecha a medida.</h1>
              <p className="lede">
                La convertimos en software que se puede usar: en la computadora, en el teléfono o en la web.
              </p>
              <p className="audience">
                El punto de partida es la idea. El formato se define después.
              </p>
              <div className="hero__actions">
                <a className="cta" href={whatsappHref} target="_blank" rel="noreferrer">
                  <span>Solicitar una reunión</span>
                  <i aria-hidden="true">→</i>
                </a>
                <button type="button" className="cta cta--quiet" onClick={() => goTo('proceso')}>
                  <span>Ver el proceso</span>
                </button>
              </div>
            </div>
            <WorldGlobe />
          </div>
        </section>

        <section className="services" id="servicios" aria-labelledby="services-title">
          <div className="section-head">
            <p className="kicker">Servicios</p>
            <h2 id="services-title">Qué se puede encargar.</h2>
            <p>Cuatro formas de construir. El alcance sale de la idea, no de un paquete cerrado.</p>
          </div>
          <div className="service-grid">
            {SERVICES.map((service) => (
              <article key={service.id}>
                <ServiceArt id={service.id} />
                <span>{service.index}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="process" id="proceso" aria-labelledby="process-title">
          <div className="section-head">
            <p className="kicker">Proceso</p>
            <h2 id="process-title">De la idea al producto en uso.</h2>
          </div>
          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step.index}>
                <span>{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact" id="contacto" aria-labelledby="contact-title">
          <div className="contact__panel">
            <p className="kicker kicker--light">Contacto</p>
            <h2 id="contact-title">Cuéntenos qué idea quiere construir.</h2>
            <p className="contact__lead">
              La primera reunión sirve para entender la idea. Sin compromiso y sin un paquete definido de antemano.
            </p>
            <div className="contact__actions">
              <a className="cta" href={whatsappHref} target="_blank" rel="noreferrer">
                <span>Escribir por WhatsApp</span>
                <i aria-hidden="true">→</i>
              </a>
              {profile.email && (
                <a className="cta cta--quiet" href={`mailto:${profile.email}`}>
                  <span>{profile.email}</span>
                </a>
              )}
            </div>
            <dl className="contact__facts">
              {profile.phone && (
                <div>
                  <dt>Teléfono</dt>
                  <dd>
                    <button type="button" onClick={() => navigator.clipboard.writeText(profile.phone).then(() => showToast('Teléfono copiado'))}>
                      {profile.phone}
                    </button>
                  </dd>
                </div>
              )}
              {profile.location && (
                <div>
                  <dt>Base</dt>
                  <dd>{profile.location}</dd>
                </div>
              )}
              <div>
                <dt>Redes</dt>
                <dd>
                  {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
                  {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
                </dd>
              </div>
            </dl>
          </div>
          <footer className="colophon">
            <span className="colophon__brand">
              <strong>Tu idea digital</strong>
              <span>JRNCarrizo</span>
            </span>
            <span>© {year}</span>
          </footer>
        </section>
      </main>
    </div>
  )
}
