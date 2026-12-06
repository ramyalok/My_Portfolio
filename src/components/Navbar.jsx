import { useEffect, useState } from 'react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { nav, profile } from '../data/portfolio.js'

export default function Navbar({ light, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach((n) => { const el = document.getElementById(n.toLowerCase()); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="text-2xl font-semibold">{profile.name}</a>
        <ul className="hidden items-center gap-6 lg:flex">
          {nav.map((n) => (
            <li key={n}><a href={`#${n.toLowerCase()}`}
              className={`text-base transition hover:text-fg ${active === n.toLowerCase() ? 'text-accent' : 'text-muted'}`}
              aria-current={active === n.toLowerCase() ? 'page' : undefined}>{n}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="btn-ghost !p-2.5" aria-label="Toggle light and dark theme">
            {light ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <a href={profile.resume} download className="btn-primary hidden sm:inline-flex"><Download size={16} />Download Resume</a>
          <button className="btn-ghost !p-2.5 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-line bg-bg px-5 py-3 lg:hidden">
          {nav.map((n) => (
            <li key={n}><a href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-2 text-base text-muted hover:text-fg">{n}</a></li>
          ))}
          <li><a href={profile.resume} download className="block py-2 text-sm text-accent">Download Resume</a></li>
        </ul>
      )}
    </header>
  )
}
