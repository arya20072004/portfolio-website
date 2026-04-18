import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Navbar.css'

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const navRef = useRef(null)
  const linksRef = useRef([])
  const indicatorRef = useRef(null)

  // GSAP stagger entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav-logo-box', {
        scale: 0.5, opacity: 0, duration: 0.6, ease: 'back.out(1.7)', delay: 1.2
      })
      gsap.from(linksRef.current, {
        y: -10, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out', delay: 1.4
      })
    }, navRef.current)
    return () => ctx.revert()
  }, [])

  // ScrollTrigger for active section
  useEffect(() => {
    const sections = navLinks.map(l => l.href.slice(1))
    const triggers = sections.map((id, i) => {
      return ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveIndex(i),
        onEnterBack: () => setActiveIndex(i),
      })
    })
    return () => triggers.forEach(t => t.kill())
  }, [])

  // Move indicator
  useEffect(() => {
    const activeLink = linksRef.current[activeIndex]
    const indicator = indicatorRef.current
    if (activeLink && indicator) {
      gsap.to(indicator, {
        x: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        duration: 0.3,
        ease: 'power2.out',
      })
    }
  }, [activeIndex])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav ref={navRef} className="navbar" role="navigation" aria-label="Main navigation">
      <a href="#home" className="nav-logo" onClick={(e) => handleNavClick(e, '#home')}>
        <span className="nav-logo-box">AB</span>
      </a>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            ref={(el) => (linksRef.current[i] = el)}
            className={`nav-link ${activeIndex === i ? 'active' : ''}`}
            onClick={(e) => handleNavClick(e, link.href)}
          >
            {link.label}
          </a>
        ))}
        <div ref={indicatorRef} className="nav-indicator" />
      </div>

      <button
        className={`hamburger ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  )
}

export default Navbar
