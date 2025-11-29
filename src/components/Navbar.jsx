import './Navbar.css'
import { useState, useEffect } from 'react'

function Navbar({ activeSection, setActiveSection }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = (section) => {
    setActiveSection(section)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo">FutureDev</div>
      <div className="nav-links">
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); handleClick('home') }}
          className={activeSection === 'home' ? 'active' : ''}
        >
          Home
        </a>
        <a 
          href="#about" 
          onClick={(e) => { e.preventDefault(); handleClick('about') }}
          className={activeSection === 'about' ? 'active' : ''}
        >
          About
        </a>
        <a 
          href="#projects" 
          onClick={(e) => { e.preventDefault(); handleClick('projects') }}
          className={activeSection === 'projects' ? 'active' : ''}
        >
          Projects
        </a>
        <a 
          href="#contact" 
          onClick={(e) => { e.preventDefault(); handleClick('contact') }}
          className={activeSection === 'contact' ? 'active' : ''}
        >
          Contact
        </a>
      </div>
    </nav>
  )
}

export default Navbar
