import { Video } from 'lucide-react'
import { assetUrl } from '../assetUrl.js'
import { showContentPreview } from '../contentPreview.js'
import { photos, pilatesVideo } from '../data.js'
import { Eyebrow, Photo } from './Shared.jsx'

export function PilatesVideo() {
  if (!pilatesVideo.src && !showContentPreview) return null
  const videoUrl = assetUrl(pilatesVideo.src)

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
            <video
              className="video-frame"
              aria-labelledby="video-title"
              src={videoUrl}
              poster={assetUrl(pilatesVideo.poster) || undefined}
              controls
              playsInline
              preload="none"
              width="1280"
              height="720"
            >
              {pilatesVideo.captions && <track kind="captions" src={assetUrl(pilatesVideo.captions)} srcLang="pt-BR" label="Português (Brasil)" default />}
              <a href={videoUrl}>Abrir o vídeo de Pilates</a>
            </video>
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
