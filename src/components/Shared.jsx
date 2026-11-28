import { MessageCircle } from 'lucide-react'
import { assetUrl } from '../assetUrl.js'
import { studio, whatsappLink } from '../data.js'
import { navigationHref } from '../siteLinks.js'

export function Brand({ isHome }) {
  return (
    <a className="brand" href={navigationHref({ id: 'inicio' }, isHome)} aria-label={studio.name}>
      {studio.logo ? (
        <img className="brand-logo" src={assetUrl(studio.logo)} alt="" width="224" height="60" />
      ) : (
        <>
          <span className="brand-type"><span>Bannwart</span>{' '}<span>Studio</span></span>
        </>
      )}
    </a>
  )
}

export function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>
}

export function Photo({ photo, sizes = '100vw', priority = false, className = '' }) {
  const path = assetUrl(`/images/${photo.file}`)
  return (
    <img
      className={className}
      src={`${path}-1280.webp`}
      srcSet={`${path}-480.webp 480w, ${path}-800.webp 800w, ${path}-1280.webp 1280w`}
      sizes={sizes}
      alt={photo.alt}
      width="1280"
      height="720"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? undefined : 'async'}
    />
  )
}

export function ContactLink({
  children = 'Agendar pelo WhatsApp',
  className = 'button button-primary',
  number = studio.whatsapp,
  message = 'Olá! Gostaria de agendar uma aula na Bannwart Studio.',
}) {
  const href = whatsappLink(number, message)
  return (
    <a className={className} href={href || navigationHref({ id: 'contato' }, false)} target={href ? '_blank' : undefined} rel={href ? 'noopener noreferrer' : undefined}>
      {href && <MessageCircle size={19} aria-hidden="true" />}
      {children}
    </a>
  )
}
