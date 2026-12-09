import { useState, useEffect } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { profile } from '../data/profile.js'
const links = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach(l => { const s = document.getElementById(l.toLowerCase()); if (s) o.observe(s) })
    return () => o.disconnect()
  }, [])
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#home" className="logo">JOE<span>.DEV</span></a>
        <nav id="menu" className={open ? 'open' : ''} aria-label="Primary">
          {links.map(l => <a key={l} href={'#' + l.toLowerCase()} className={active === l.toLowerCase() ? 'active' : ''} onClick={() => setOpen(false)}>{l}</a>)}
          <a className="btn sm" href={profile.resume} download><Download size={14} />Resume</a>
        </nav>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </header>
  )
}
