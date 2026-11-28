import { studioVideos } from '../data.js'
import { Eyebrow } from './Shared.jsx'
import { VideoPlayer } from './VideoPlayer.jsx'

export function StudioTour() {
  return (
    <section id="visita" className="section studio-tour" aria-labelledby="tour-title">
      <div className="wrap studio-tour-inner">
        <div className="studio-tour-copy">
          <Eyebrow>Visita em vídeo</Eyebrow>
          <h2 id="tour-title">Conheça o estúdio <em>por dentro.</em></h2>
          <p>Explore as salas da Bannwart Studio na Penha antes de agendar a sua visita.</p>
        </div>
        <div className="studio-tour-videos">
          {studioVideos.map((video) => {
            const titleId = `tour-${video.id}-title`
            return (
              <article className="tour-card" key={video.id}>
                <VideoPlayer video={video} titleId={titleId} className="video-frame tour-video-frame" />
                <div className="tour-card-copy">
                  <h3 id={titleId}>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
