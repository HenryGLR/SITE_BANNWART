import { assetUrl } from './assetUrl.js'
import { locations, studio, whatsappLink } from './data.js'

export const studioWhatsApp = whatsappLink(studio.whatsapp, 'Olá! Gostaria de agendar uma aula na Bannwart Studio.')
export const hasWhatsApp = Boolean(studioWhatsApp) || locations.some(({ whatsapp }) => whatsappLink(whatsapp, 'Olá!'))

export function navigationHref(item, isHome) {
  if (item.path) return assetUrl(`/${item.path}`)
  return `${isHome ? '' : assetUrl('/')}#${item.id}`
}
