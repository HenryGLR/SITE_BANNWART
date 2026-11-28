import { Video } from 'lucide-react'
import { showContentPreview } from '../contentPreview.js'
import { photos, pilatesVideo } from '../data.js'
import { Eyebrow, Photo } from './Shared.jsx'
import { VideoPlayer } from './VideoPlayer.jsx'

export function PilatesVideo() {
  if (!pilatesVideo.src && !showContentPreview) return null

  return (
    <section id="demonstracao" className="section pilates-video" aria-labelledby="video-title">
      <div className="wrap video-layout">
        <div className="video-copy">
          <Eyebrow>Pilates na prática</Eyebrow>
          <h2 id="video-title">Veja o Pilates <em>em movimento.</em></h2>
          <p>{pilatesVideo.description}</p>
        </div>
        <div>
          {pilatesVideo.src ? (
            <VideoPlayer video={pilatesVideo} titleId="video-title" />
          ) : (
            <figure className="video-frame video-preview">
              <Photo photo={photos.pilates} sizes="(max-width: 780px) 100vw, 55vw" />
              <figcaption><Video size={21} aria-hidden="true" /> Prévia do espaço para o vídeo</figcaption>
            </figure>
          )}
          {pilatesVideo.src && pilatesVideo.transcript && (
            <details className="video-transcript">
              <summary>Ler a descrição do exercício</summary>
              <p>{pilatesVideo.transcript}</p>
            </details>
          )}
        </div>
      </div>
    </section>
  )
}
