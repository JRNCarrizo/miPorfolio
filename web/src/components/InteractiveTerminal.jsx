import { useState } from 'react'

const TERMINAL_TABS = [
  { id: 'cli', label: 'terminal.sh' },
  { id: 'spec', label: 'architecture.json' },
  { id: 'log', label: 'sys_status.log' },
]

export default function InteractiveTerminal({ profile, onOpenConfigurator }) {
  const [activeTab, setActiveTab] = useState('cli')
  const [history, setHistory] = useState([
    {
      cmd: 'jrn --whoami',
      output: [
        `Jorge R. N. Carrizo // Software Engineer`,
        `Especialista en sistemas web, software de escritorio (Electron) y apps móviles (Capacitor).`,
        `Arquitectura limpia, rápida y sin costos innecesarios de infraestructura.`,
      ],
    },
  ])

  function runCommand(command) {
    if (command === 'clear') {
      setHistory([])
      return
    }

    let output = []
    if (command === 'jrn --services') {
      output = [
        '▹ Sistemas Web & Paneles de Gestión (React, Node, Netlify, Cloud)',
        '▹ Aplicaciones de Escritorio para Windows y Mac (Electron)',
        '▹ Aplicaciones Móviles Android con soporte Offline (Capacitor)',
        '▹ Integraciones de Hardware, Cámaras y Automatizaciones',
      ]
    } else if (command === 'jrn --stack') {
      output = [
        'Frontend : React 19, TypeScript, JavaScript, CSS3 Moderno, Vite',
        'Desktop  : Electron (integración nativa con Windows / macOS)',
        'Mobile   : Capacitor, Android SDK, SQLite Offline-first',
        'Backend  : Java, Spring Boot, REST APIs, PostgreSQL, MySQL',
      ]
    } else if (command === 'jrn --deploy') {
      output = [
        'Deploy Architecture:',
        '• Hosting Web: 100% Jamstack en Netlify (0 costo de servidores, CDN global).',
        '• CMS Local: Panel Electron con sincronización directa vía Git.',
        '• Cero bases de datos expuestas = Cero riesgos de seguridad y costo $0.',
      ]
    } else if (command === 'jrn --quote') {
      output = ['Abriendo configurador interactivo de solución...']
      const el = document.getElementById('configurador')
      el?.scrollIntoView({ behavior: 'smooth' })
      if (onOpenConfigurator) onOpenConfigurator()
    }

    setHistory((prev) => [...prev, { cmd: command, output }])
  }

  return (
    <div className="dev-terminal" aria-label="Consola interactiva de desarrollo">
      <div className="dev-terminal__header">
        <div className="dev-terminal__dots">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
        </div>
        <div className="dev-terminal__tabs">
          {TERMINAL_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`dev-tab ${activeTab === tab.id ? 'dev-tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="dev-terminal__badge">JAMSTACK · NETLIFY</span>
      </div>

      <div className="dev-terminal__body">
        {activeTab === 'cli' && (
          <div className="cli-view">
            <div className="cli-welcome">
              <span className="cli-prompt">$</span> JRN Software Engine v2.0 initialized.
              <br />
              <span className="cli-muted">Haz clic en los comandos para interactuar:</span>
            </div>

            <div className="cli-quick-commands">
              <button
                type="button"
                className="cli-btn"
                onClick={() => runCommand('jrn --services')}
              >
                jrn --services
              </button>
              <button
                type="button"
                className="cli-btn"
                onClick={() => runCommand('jrn --stack')}
              >
                jrn --stack
              </button>
              <button
                type="button"
                className="cli-btn"
                onClick={() => runCommand('jrn --deploy')}
              >
                jrn --deploy
              </button>
              <button
                type="button"
                className="cli-btn cli-btn--accent"
                onClick={() => runCommand('jrn --quote')}
              >
                jrn --quote ↗
              </button>
              <button
                type="button"
                className="cli-btn cli-btn--ghost"
                onClick={() => runCommand('clear')}
              >
                clear
              </button>
            </div>

            <div className="cli-history">
              {history.map((item, idx) => (
                <div key={idx} className="cli-history-entry">
                  <div className="cli-input-line">
                    <span className="cli-arrow">❯</span>
                    <span className="cli-cmd">{item.cmd}</span>
                  </div>
                  <div className="cli-output">
                    {item.output.map((line, lIdx) => (
                      <div key={lIdx} className="cli-output-line">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'spec' && (
          <pre className="code-view">
            <code>{`{
  "engineer": "Jorge R. N. Carrizo",
  "location": "Buenos Aires, Argentina",
  "architecture": {
    "web": "React 19 + Vite (Deploy estático en Netlify)",
    "desktop": "Electron (Windows / macOS sin dependencias)",
    "mobile": "Capacitor + Android (Offline-First)",
    "backend": "Java + Spring Boot + SQL (opcional para empresas)"
  },
  "advantages": [
    "Sin costos mensuales de hosting",
    "Alta velocidad de carga (sub-segundo)",
    "Diseño enfocado a la usabilidad de negocio"
  ],
  "status": "AVAILABLE_FOR_PROJECTS"
}`}</code>
          </pre>
        )}

        {activeTab === 'log' && (
          <div className="log-view">
            <div className="log-line">
              <span className="log-time">[15:30:12]</span> <span className="log-ok">INFO</span> Site built with Vite & React 19.
            </div>
            <div className="log-line">
              <span className="log-time">[15:30:13]</span> <span className="log-ok">INFO</span> Netlify deployment ready (CDN edge cached).
            </div>
            <div className="log-line">
              <span className="log-time">[15:30:14]</span> <span className="log-ok">INFO</span> Zero server database overhead.
            </div>
            <div className="log-line">
              <span className="log-time">[15:30:15]</span> <span className="log-cyan">STATUS</span> Listening for client requests.
            </div>
          </div>
        )}
      </div>

      <div className="dev-terminal__footer">
        <span>⚡ 100% Client-Side Engine</span>
        <span>LATENCIA: &lt;15ms</span>
      </div>
    </div>
  )
}
