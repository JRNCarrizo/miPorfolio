import { useState, useMemo } from 'react'

const PLATFORMS = [
  {
    id: 'web',
    name: 'Sistema Web / Cloud',
    icon: '🌐',
    desc: 'Panel responsivo accesible desde cualquier navegador y dispositivo.',
    baseTech: ['React', 'Vite', 'REST API'],
  },
  {
    id: 'desktop',
    name: 'App de Escritorio',
    icon: '🖥️',
    desc: 'Software instalado para Windows/Mac con alto rendimiento y acceso local.',
    baseTech: ['Electron', 'React', 'Node.js'],
  },
  {
    id: 'mobile',
    name: 'App Móvil (Android)',
    icon: '📱',
    desc: 'Aplicación nativa/híbrida con Capacitor, soporte offline y notificaciones.',
    baseTech: ['Capacitor', 'React', 'Android'],
  },
  {
    id: 'backend',
    name: 'Backend & APIs Robustas',
    icon: '⚙️',
    desc: 'Servicios de alta concurrencia, reglas de negocio y bases de datos SQL.',
    baseTech: ['Java', 'Spring Boot', 'PostgreSQL / MySQL'],
  },
]

const MODULES = [
  {
    id: 'stock',
    name: 'Gestión de Stock e Inventario',
    icon: '📦',
    category: 'Operaciones',
    desc: 'Control de existencias, ingresos, egresos y alertas de faltantes.',
    refProject: 'catalogo-productos',
  },
  {
    id: 'shifts',
    name: 'Turnero & Asignación de Recursos',
    icon: '⏱️',
    category: 'Logística',
    desc: 'Cola inteligente según cupos, condiciones y horarios disponibles.',
    refProject: 'turnero',
  },
  {
    id: 'metrics',
    name: 'Dashboard con Métricas & Reportes',
    icon: '📊',
    category: 'Gestión',
    desc: 'Gráficos interactivos, KPIs en tiempo real y exportación de datos.',
    refProject: 'conciliacion',
  },
  {
    id: 'hardware',
    name: 'Conexión a Cámaras / WebRTC / Hardware',
    icon: '📹',
    category: 'Multimedia',
    desc: 'Integración de dispositivos, streaming local o captura multicámara.',
    refProject: 'studio-live',
  },
  {
    id: 'finance',
    name: 'Conciliación Financiera o Bancaria',
    icon: '🏦',
    category: 'Finanzas',
    desc: 'Cruce automatizado de extractos bancarios vs movimientos internos.',
    refProject: 'conciliacion',
  },
  {
    id: 'offline',
    name: 'Arquitectura Offline-First',
    icon: '⚡',
    category: 'Resiliencia',
    desc: 'Continúa operando sin internet y sincroniza al recuperar conexión.',
    refProject: 'catalogo-productos',
  },
  {
    id: 'auth',
    name: 'Roles, Permisos & Auditoría',
    icon: '🔐',
    category: 'Seguridad',
    desc: 'Control de accesos granular por perfil (administrador, operador, cliente).',
  },
  {
    id: 'catalog',
    name: 'Catálogo Comercial & Pedidos',
    icon: '🏷️',
    category: 'Ventas',
    desc: 'Muestrario digital para clientes con envío de pedidos a WhatsApp.',
    refProject: 'catalogo-productos',
  },
]

export default function ProjectConfigurator({ profile, projects = [], onSelectProject }) {
  const [selectedPlatforms, setSelectedPlatforms] = useState(['web', 'desktop'])
  const [selectedModules, setSelectedModules] = useState(['stock', 'metrics', 'auth'])
  const [copied, setCopied] = useState(false)

  function togglePlatform(id) {
    setSelectedPlatforms((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev // Mantener al menos una
        return prev.filter((item) => item !== id)
      }
      return [...prev, id]
    })
  }

  function toggleModule(id) {
    setSelectedModules((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id)
      }
      return [...prev, id]
    })
  }

  const analysis = useMemo(() => {
    const techSet = new Set()

    selectedPlatforms.forEach((pId) => {
      const p = PLATFORMS.find((item) => item.id === pId)
      if (p) p.baseTech.forEach((t) => techSet.add(t))
    })

    if (selectedModules.includes('finance') || selectedModules.includes('shifts')) {
      techSet.add('Java')
      techSet.add('Spring Boot')
      techSet.add('SQL')
    }

    if (selectedModules.includes('hardware')) {
      techSet.add('WebRTC')
    }

    if (selectedModules.includes('offline')) {
      techSet.add('SQLite')
    }

    // Matching projects
    const matched = projects.filter((proj) => {
      if (selectedPlatforms.includes('desktop') && (proj.stack || []).includes('Electron')) return true
      if (selectedPlatforms.includes('mobile') && (proj.stack || []).some((s) => ['Capacitor', 'Android', 'React Native'].includes(s))) return true
      if (selectedModules.includes('finance') && proj.id === 'conciliacion') return true
      if (selectedModules.includes('hardware') && proj.id === 'studio-live') return true
      if (selectedModules.includes('stock') && (proj.id === 'catalogo-productos' || proj.id === 'stock-bodega')) return true
      return false
    }).slice(0, 3)

    // Weeks estimation
    const baseWeeks = selectedPlatforms.length * 1.5
    const moduleWeeks = selectedModules.length * 0.8
    const totalWeeksMin = Math.max(2, Math.round(baseWeeks + moduleWeeks * 0.7))
    const totalWeeksMax = Math.round(totalWeeksMin * 1.5)

    return {
      techs: Array.from(techSet),
      matchedProjects: matched,
      estimatedTime: `${totalWeeksMin} a ${totalWeeksMax} semanas para MVP funcional`,
    }
  }, [selectedPlatforms, selectedModules, projects])

  const platformNames = selectedPlatforms
    .map((id) => PLATFORMS.find((p) => p.id === id)?.name)
    .filter(Boolean)
    .join(' + ')

  const moduleNames = selectedModules
    .map((id) => MODULES.find((m) => m.id === id)?.name)
    .filter(Boolean)
    .join(', ')

  const whatsappMessage = `Hola Jorge! Estuve usando el configurador interactivo de tu web.
Estoy necesitando una solución con:
• Plataforma: ${platformNames}
• Módulos requeridos: ${moduleNames || 'A definir'}
• Tecnologías sugeridas: ${analysis.techs.join(', ')}

¿Podemos coordinar para conversar y cotizarlo en detalle?`

  const whatsappHref = profile.whatsapp
    ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`
    : `mailto:${profile.email}?subject=${encodeURIComponent('Consulta sobre desarrollo de software')}&body=${encodeURIComponent(whatsappMessage)}`

  function copySummary() {
    navigator.clipboard.writeText(whatsappMessage).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  return (
    <section className="configurator-section" id="configurador" aria-labelledby="configurator-title">
      <div className="section-telemetry">
        <span className="telemetry-pill">
          <span className="pulse-indicator pulse-indicator--cyan" />
          INTERACTIVE ARCHITECTURE BUILDER
        </span>
        <span className="telemetry-code">SYS://CONFIG_V2.4</span>
      </div>

      <div className="configurator-heading">
        <div className="heading-tag">PASO A PASO INTERACTIVO</div>
        <h2 id="configurator-title">
          Diseña la arquitectura de tu <em>próximo sistema</em>
        </h2>
        <p className="configurator-subtitle">
          Selecciona las plataformas y módulos que necesita tu negocio. El sistema calcula en vivo la arquitectura técnica sugerida, referencias reales y te permite consultar con un clic.
        </p>
      </div>

      <div className="configurator-grid">
        {/* Left Column: Interactive Inputs */}
        <div className="configurator-controls">
          {/* Step 1: Platforms */}
          <div className="config-block">
            <div className="config-block__header">
              <span className="step-badge">01</span>
              <div>
                <h3>¿En qué entornos se va a utilizar?</h3>
                <p>Puedes seleccionar más de uno para sistemas multiplataforma integrados.</p>
              </div>
            </div>

            <div className="platform-options">
              {PLATFORMS.map((platform) => {
                const isSelected = selectedPlatforms.includes(platform.id)
                return (
                  <button
                    key={platform.id}
                    type="button"
                    className={`platform-card ${isSelected ? 'platform-card--selected' : ''}`}
                    onClick={() => togglePlatform(platform.id)}
                    aria-pressed={isSelected}
                  >
                    <div className="platform-card__icon">{platform.icon}</div>
                    <div className="platform-card__info">
                      <div className="platform-card__top">
                        <span className="platform-card__name">{platform.name}</span>
                        <span className="check-box">{isSelected ? '✓' : ''}</span>
                      </div>
                      <p className="platform-card__desc">{platform.desc}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 2: Modules */}
          <div className="config-block">
            <div className="config-block__header">
              <span className="step-badge">02</span>
              <div>
                <h3>¿Qué funciones o procesos debe resolver?</h3>
                <p>Haz clic en los módulos que requiera tu operación.</p>
              </div>
            </div>

            <div className="modules-chips">
              {MODULES.map((module) => {
                const isSelected = selectedModules.includes(module.id)
                return (
                  <button
                    key={module.id}
                    type="button"
                    className={`module-chip ${isSelected ? 'module-chip--selected' : ''}`}
                    onClick={() => toggleModule(module.id)}
                    aria-pressed={isSelected}
                  >
                    <span className="module-chip__icon">{module.icon}</span>
                    <span className="module-chip__label">{module.name}</span>
                    <span className="module-chip__status">{isSelected ? '✓' : '+'}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Live Output & Architecture Blueprint */}
        <div className="configurator-preview">
          <div className="preview-terminal">
            <div className="terminal-bar">
              <div className="terminal-dots">
                <span className="dot dot--red" />
                <span className="dot dot--yellow" />
                <span className="dot dot--green" />
              </div>
              <span className="terminal-title">architecture-output.spec</span>
              <span className="terminal-tag">LIVE ENGINE</span>
            </div>

            <div className="terminal-body">
              <div className="spec-item">
                <span className="spec-label">// PLATAFORMAS OBJETIVO</span>
                <div className="spec-tags">
                  {selectedPlatforms.map((pId) => {
                    const p = PLATFORMS.find((item) => item.id === pId)
                    return (
                      <span key={pId} className="tag tag--cyan">
                        {p?.icon} {p?.name}
                      </span>
                    )
                  })}
                </div>
              </div>

              <div className="spec-item">
                <span className="spec-label">// STACK TÉCNICO CALCULADO</span>
                <div className="spec-tags">
                  {analysis.techs.map((t) => (
                    <span key={t} className="tag tag--emerald">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="spec-item">
                <span className="spec-label">// MÓDULOS ACTIVOS ({selectedModules.length})</span>
                <ul className="spec-list">
                  {selectedModules.map((mId) => {
                    const m = MODULES.find((item) => item.id === mId)
                    return (
                      <li key={mId}>
                        <span className="bullet">▹</span>
                        <strong>{m?.name}</strong>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="spec-highlight">
                <div className="spec-highlight__row">
                  <span className="label">TIEMPO ESTIMADO MVP:</span>
                  <span className="value">{analysis.estimatedTime}</span>
                </div>
                <div className="spec-highlight__row">
                  <span className="label">ARQUITECTURA:</span>
                  <span className="value">Limpia · Sin ataduras a nubes costosas</span>
                </div>
              </div>

              {analysis.matchedProjects.length > 0 && (
                <div className="matched-projects">
                  <span className="spec-label">// PROYECTOS SIMILARES EN MI PORTFOLIO:</span>
                  <div className="matched-list">
                    {analysis.matchedProjects.map((p) => (
                      <a
                        key={p.id}
                        href={`#project-${p.id}`}
                        className="matched-card"
                        onClick={() => onSelectProject && onSelectProject(p.id)}
                      >
                        <span className="matched-card__title">→ {p.title}</span>
                        <span className="matched-card__cat">{p.category}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="preview-terminal__actions">
              <a
                className="btn-action btn-action--whatsapp"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <span>Consultar por WhatsApp con esta configuración</span>
                <span className="btn-arrow">↗</span>
              </a>

              <button
                type="button"
                className="btn-action btn-action--ghost"
                onClick={copySummary}
              >
                <span>{copied ? '✓ ¡Resumen Copiado!' : 'Copiar propuesta técnica'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
