import { useState, useEffect, useRef } from 'react'

export default function CommandPalette({
  isOpen,
  onClose,
  profile,
  onFilterCategory,
  onOpenConfigurator,
}) {
  const [query, setQuery] = useState('')
  const [copiedText, setCopiedText] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (isOpen) {
          onClose()
        } else {
          // Open handled by parent, but if we have toggle:
          // Parent passes isOpen
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  if (!isOpen) return null

  function copyValue(value, label) {
    navigator.clipboard.writeText(value).then(() => {
      setCopiedText(`¡${label} copiado!`)
      setTimeout(() => setCopiedText(''), 2000)
    })
  }

  const actions = [
    {
      id: 'configurator',
      icon: '🛠️',
      title: 'Diseñar arquitectura (Configurador interactivo)',
      subtitle: 'Calcula stack, tiempos y módulos de tu proyecto',
      action: () => {
        onClose()
        const el = document.getElementById('configurador')
        el?.scrollIntoView({ behavior: 'smooth' })
        if (onOpenConfigurator) onOpenConfigurator()
      },
      tags: ['cotizar', 'presupuesto', 'precio', 'calcular', 'arquitectura'],
    },
    {
      id: 'projects',
      icon: '📂',
      title: 'Ver todos los proyectos',
      subtitle: 'Explorar sistemas web, desktop y mobile desarrollados',
      action: () => {
        onClose()
        if (onFilterCategory) onFilterCategory('all')
        document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })
      },
      tags: ['proyectos', 'trabajos', 'portfolio', 'apps'],
    },
    {
      id: 'desktop-apps',
      icon: '🖥️',
      title: 'Filtrar proyectos de Escritorio (Electron)',
      subtitle: 'Studio Live, Aula Media, software para Windows/Mac',
      action: () => {
        onClose()
        if (onFilterCategory) onFilterCategory('desktop')
        document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })
      },
      tags: ['escritorio', 'desktop', 'electron', 'windows', 'mac'],
    },
    {
      id: 'mobile-apps',
      icon: '📱',
      title: 'Filtrar proyectos Móviles (Capacitor / Android)',
      subtitle: 'App de cámaras, miAgenda, aplicaciones offline',
      action: () => {
        onClose()
        if (onFilterCategory) onFilterCategory('mobile')
        document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })
      },
      tags: ['movil', 'mobile', 'capacitor', 'android', 'react native'],
    },
    {
      id: 'stack',
      icon: '⚡',
      title: 'Explorar Tech Stack y Habilidades',
      subtitle: 'Java, Spring Boot, React, Electron, Capacitor, PostgreSQL',
      action: () => {
        onClose()
        document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' })
      },
      tags: ['stack', 'tecnologias', 'skills', 'java', 'react', 'spring'],
    },
    {
      id: 'whatsapp',
      icon: '💬',
      title: 'Conversar por WhatsApp directo',
      subtitle: `Abrir chat con ${profile.phone || '+54 11 3833-2282'}`,
      action: () => {
        onClose()
        window.open(`https://wa.me/${profile.whatsapp}`, '_blank')
      },
      tags: ['whatsapp', 'contacto', 'mensaje', 'telefono'],
    },
    {
      id: 'email',
      icon: '✉️',
      title: 'Enviar correo electrónico',
      subtitle: profile.email || 'jrncarrizo@gmail.com',
      action: () => {
        onClose()
        window.location.href = `mailto:${profile.email}`
      },
      tags: ['email', 'correo', 'mail', 'escribir'],
    },
    {
      id: 'copy-email',
      icon: '📋',
      title: 'Copiar dirección de email',
      subtitle: profile.email,
      action: () => copyValue(profile.email, 'Email'),
      tags: ['copiar', 'email'],
    },
    {
      id: 'cv',
      icon: '📄',
      title: 'Descargar Curriculum Vitae (PDF)',
      subtitle: 'Ver trayectoria completa y experiencia técnica',
      action: () => {
        onClose()
        window.open(`/content/${profile.cvFile || 'CV_JorgeR.N.Carrizo.pdf'}`, '_blank')
      },
      tags: ['cv', 'curriculum', 'pdf', 'resumé'],
    },
  ]

  const filtered = actions.filter((item) => {
    if (!query) return true
    const q = query.toLowerCase()
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.tags.some((t) => t.includes(q))
    )
  })

  return (
    <div className="palette-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="palette-modal" onClick={(e) => e.stopPropagation()}>
        <div className="palette-search">
          <span className="palette-search__icon">⚡</span>
          <input
            ref={inputRef}
            type="text"
            className="palette-search__input"
            placeholder="Escribe un comando o busca: 'cotizar', 'escritorio', 'whatsapp'..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="palette-esc" onClick={onClose}>ESC</kbd>
        </div>

        {copiedText && <div className="palette-toast">{copiedText}</div>}

        <div className="palette-results">
          {filtered.length === 0 ? (
            <div className="palette-empty">
              No se encontraron comandos para &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className="palette-item"
                onClick={item.action}
              >
                <span className="palette-item__icon">{item.icon}</span>
                <div className="palette-item__content">
                  <span className="palette-item__title">{item.title}</span>
                  <span className="palette-item__subtitle">{item.subtitle}</span>
                </div>
                <span className="palette-item__arrow">↵</span>
              </button>
            ))
          )}
        </div>

        <div className="palette-footer">
          <span>Navegar con teclado</span>
          <span className="palette-badge">ESC para cerrar</span>
        </div>
      </div>
    </div>
  )
}
