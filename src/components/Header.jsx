import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../data.js'
import { Brand, ContactLink } from './Shared.jsx'

export function Header() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('inicio')
  const toggle = useRef(null)

  useEffect(() => {
    function updateCurrent() {
      const visible = [...navigation].reverse().find(({ id }) => document.getElementById(id).getBoundingClientRect().top <= window.innerHeight * .35)
      setCurrent(visible?.id ?? 'inicio')
    }
    updateCurrent()
    window.addEventListener('scroll', updateCurrent, { passive: true })
    window.addEventListener('resize', updateCurrent)
    return () => {
      window.removeEventListener('scroll', updateCurrent)
      window.removeEventListener('resize', updateCurrent)
    }
  }, [])

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
    }}>
      <div className="wrap header-inner">
        <Brand />
        <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Navegação principal">
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <div className="mobile-book" onClick={() => setOpen(false)}><ContactLink /></div>
        </nav>
        <div className="desktop-book"><ContactLink className="button button-outline" /></div>
      </div>
    </header>
  )
}
