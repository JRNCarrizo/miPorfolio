import { useEffect, useState } from 'react'
import { contentUrl } from '../lib/content'

export default function LightboxModal({ images = [], initialIndex = 0, title = '', onClose }) {
  const [index, setIndex] = useState(initialIndex)

  useEffect(() => {
    setIndex(initialIndex)
  }, [initialIndex, title])

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIndex((current) => (current + 1) % images.length)
      if (e.key === 'ArrowLeft') setIndex((current) => (current - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', handleKeyDown)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previous
    }
  }, [onClose, images.length])

  if (!images.length) return null

  const hasMany = images.length > 1

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-header">
          <span className="lightbox-title">
            {title}
            {hasMany ? <em>{index + 1} / {images.length}</em> : null}
          </span>
          <button type="button" className="lightbox-close" onClick={onClose}>
            Cerrar
          </button>
        </div>

        <div className="lightbox-image-wrap">
          {hasMany && (
            <button
              type="button"
              className="lightbox-nav lightbox-nav--prev"
              onClick={() => setIndex((current) => (current - 1 + images.length) % images.length)}
              aria-label="Captura anterior"
            >
              ‹
            </button>
          )}
          <img
            src={contentUrl(images[index])}
            alt={`${title}, captura ${index + 1}`}
            className="lightbox-image"
          />
          {hasMany && (
            <button
              type="button"
              className="lightbox-nav lightbox-nav--next"
              onClick={() => setIndex((current) => (current + 1) % images.length)}
              aria-label="Captura siguiente"
            >
              ›
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
