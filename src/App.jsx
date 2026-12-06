import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import { About, Skills, Experience, AISection, Education } from './components/Sections.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [light, setLight] = useState(() => localStorage.getItem('theme') === 'light')
  const [top, setTop] = useState(false)
  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
    localStorage.setItem('theme', light ? 'light' : 'dark')
  }, [light])
  useEffect(() => {
    const on = () => setTop(window.scrollY > 600)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <Navbar light={light} toggleTheme={() => setLight(!light)} />
      <main><Hero /><About /><Skills /><Experience /><Projects /><AISection /><Education /><Contact /></main>
      <Footer />
      {top && <a href="#home" aria-label="Back to top" className="btn-primary fixed bottom-6 right-6 z-40 !p-3"><ArrowUp size={18} /></a>}
    </>
  )
}
