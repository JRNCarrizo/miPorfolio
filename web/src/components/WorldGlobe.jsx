import { useEffect, useRef } from 'react'
import createGlobe from 'cobe'

const MARKERS = [
  { location: [-34.6, -58.38], size: 0.1, id: 'buenos-aires' },
]

const ARCS = [
  { from: [-34.6, -58.38], to: [-23.55, -46.63] },
  { from: [-34.6, -58.38], to: [40.42, -3.7] },
  { from: [-34.6, -58.38], to: [25.76, -80.19] },
  { from: [-34.6, -58.38], to: [51.5, -0.12] },
]

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export default function WorldGlobe() {
  const canvasRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const frame = frameRef.current
    if (!canvas || !frame) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pointer = {
      down: false,
      x: 0,
      y: 0,
      phi: 4.2,
      theta: 0.34,
      velX: 0,
      velY: 0,
    }

    const measure = () => Math.max(frame.clientWidth, 280)

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: measure(),
      height: measure(),
      phi: pointer.phi,
      theta: pointer.theta,
      dark: 1,
      diffuse: 1.25,
      mapSamples: 14000,
      mapBrightness: 6.5,
      mapBaseBrightness: 0.04,
      baseColor: [0.32, 0.55, 1],
      markerColor: [0.75, 0.95, 1],
      glowColor: [0.16, 0.36, 0.95],
      arcColor: [0.55, 0.78, 1],
      arcWidth: 0.55,
      arcHeight: 0.25,
      markerElevation: 0.1,
      opacity: 0.98,
      markers: MARKERS,
      arcs: ARCS,
    })

    let raf = 0
    const tick = () => {
      if (!pointer.down) {
        if (!reduce) pointer.phi += 0.0035
        pointer.phi += pointer.velX
        pointer.theta = clamp(pointer.theta + pointer.velY, 0.12, 1.05)
        pointer.velX *= 0.92
        pointer.velY *= 0.92
      }
      globe.update({
        phi: pointer.phi,
        theta: pointer.theta,
        width: measure(),
        height: measure(),
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    function down(event) {
      pointer.down = true
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.velX = 0
      pointer.velY = 0
      canvas.setPointerCapture?.(event.pointerId)
      frame.dataset.dragging = 'true'
    }

    function move(event) {
      if (!pointer.down) return
      const dx = event.clientX - pointer.x
      const dy = event.clientY - pointer.y
      pointer.x = event.clientX
      pointer.y = event.clientY
      const vx = dx / 200
      const vy = dy / 300
      pointer.phi += vx
      pointer.theta = clamp(pointer.theta + vy, 0.12, 1.05)
      pointer.velX = vx
      pointer.velY = vy
    }

    function up() {
      pointer.down = false
      delete frame.dataset.dragging
    }

    canvas.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)

    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      globe.destroy()
    }
  }, [])

  return (
    <div className="world" ref={frameRef}>
      <span className="world__ring" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="world__canvas"
        role="img"
        aria-label="Mundo interactivo"
      />
    </div>
  )
}
