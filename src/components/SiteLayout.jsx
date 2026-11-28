import { Instagram, MessageCircle } from 'lucide-react'
import { navigation, studio } from '../data.js'
import { hasWhatsApp, navigationHref, studioWhatsApp } from '../siteLinks.js'
import { Header } from './Header.jsx'
import { Brand } from './Shared.jsx'

export function SiteLayout({ isHome = false, children }) {
  return (
    <>
      <a className="skip-link" href="#main">Ir para o conteúdo</a>
      <Header isHome={isHome} />
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-inner">
            <Brand isHome={isHome} />
            <nav aria-label="Navegação do rodapé">
              {navigation.map((item) => <a key={item.id} href={navigationHref(item, isHome)}>{item.label}</a>)}
            </nav>
            {studio.instagram && <a className="icon-button" href={studio.instagram} target="_blank" rel="noopener noreferrer" aria-label="Bannwart Studio no Instagram"><Instagram aria-hidden="true" /></a>}
          </div>
          <p>© Bannwart Studio. Todos os direitos reservados.</p>
        </div>
        {hasWhatsApp && (
          <a className="floating-contact" href={studioWhatsApp || navigationHref({ id: 'contato' }, isHome)} target={studioWhatsApp ? '_blank' : undefined} rel={studioWhatsApp ? 'noopener noreferrer' : undefined} aria-label="Agendar pelo WhatsApp">
            <MessageCircle size={25} aria-hidden="true" />
          </a>
        )}
      </footer>
    </>
  )
}
