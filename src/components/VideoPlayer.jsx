import { assetUrl } from '../assetUrl.js'

export function VideoPlayer({ video, titleId, className = 'video-frame' }) {
  const src = assetUrl(video.src)

  return (
    <video
      className={className}
      aria-labelledby={titleId}
      src={src}
      poster={assetUrl(video.poster) || undefined}
      controls
      playsInline
      preload="none"
      width={video.width ?? 1280}
      height={video.height ?? 720}
    >
      {video.captions && <track kind="captions" src={assetUrl(video.captions)} srcLang="pt-BR" label="Português (Brasil)" default />}
      <a href={src}>Abrir o vídeo</a>
    </video>
  )
}
