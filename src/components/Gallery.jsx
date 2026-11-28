import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { gallery } from '../data.js'
import { Eyebrow, Photo } from './Shared.jsx'

export function Gallery() {
  const dialog = useRef(null)
  const [index, setIndex] = useState(0)
  const current = gallery[index]

  function move(step) {
    setIndex((previous) => (previous + step + gallery.length) % gallery.length)
  }

  return (
    <section className="section gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-intro">
          <Eyebrow>Galeria</Eyebrow>
          <h2 id="gallery-title">Por dentro do estúdio</h2>
        </div>
        <div className="gallery-grid">
          {gallery.map((photo, position) => (
            <figure key={photo.file}>
              <button className="gallery-trigger" type="button" aria-label={`Ampliar foto: ${photo.caption}`} onClick={() => {
                setIndex(position)
                dialog.current.showModal()
              }}>
                <Photo photo={photo} sizes="(max-width: 600px) 100vw, (max-width: 850px) 50vw, 33vw" />
                <span className="expand"><Maximize2 size={17} aria-hidden="true" /></span>
              </button>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="lightbox" aria-labelledby="photo-caption" onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close()
      }}>
        <div className="lightbox-content">
          <button className="icon-button close-photo" type="button" aria-label="Fechar foto" onClick={() => dialog.current.close()}><X aria-hidden="true" /></button>
          <Photo photo={current} sizes="(max-width: 850px) 100vw, 850px" />
          <div className="lightbox-footer">
            <button className="icon-button" type="button" aria-label="Foto anterior" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
            <p id="photo-caption" aria-live="polite">{current.caption} <span>({index + 1} de {gallery.length})</span></p>
            <button className="icon-button" type="button" aria-label="Próxima foto" onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
