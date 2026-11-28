import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../data.js'
import { navigationHref } from '../siteLinks.js'
import { Brand, ContactLink } from './Shared.jsx'

const sections = navigation.filter(({ path }) => !path).reverse()

export function Header({ isHome }) {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('inicio')
  const toggle = useRef(null)

  useEffect(() => {
    if (!isHome) return

    function updateCurrent() {
      const visible = sections.find(({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * .35)
      setCurrent(visible?.id ?? 'inicio')
    }
    updateCurrent()
    window.addEventListener('scroll', updateCurrent, { passive: true })
    window.addEventListener('resize', updateCurrent)
    return () => {
      window.removeEventListener('scroll', updateCurrent)
      window.removeEventListener('resize', updateCurrent)
    }
  }, [isHome])

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
    }}>
      <div className="wrap header-inner">
        <Brand isHome={isHome} />
        <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.id} href={navigationHref(item, isHome)} aria-current={isHome ? (current === item.id ? 'location' : undefined) : (item.path ? 'page' : undefined)} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
          <div className="mobile-book" onClick={() => setOpen(false)}><ContactLink /></div>
        </nav>
        <div className="desktop-book"><ContactLink className="button button-outline" /></div>
      </div>
    </header>
  )
}
