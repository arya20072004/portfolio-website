import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { FiGithub, FiLinkedin, FiDownload, FiArrowDown } from 'react-icons/fi'
import ThreeHero from './ThreeHero'
import '../styles/Hero.css'

const roles = ['ML Engineer', 'Data Science Enthusiast', 'Problem Solver']

function Hero() {
  const heroRef = useRef(null)
  const [typedText, setTypedText] = useState('')
  const typewriterRef = useRef({ roleIndex: 0, charIndex: 0, deleting: false })

  // GSAP entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.5 })

      // Eyebrow
      tl.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.6, ease: 'power2.out' })

      // Character stagger
      tl.from('.hero-name .char', {
        y: 60, opacity: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out'
      }, '-=0.2')

      // Tagline
      tl.from('.hero-tagline', { y: 20, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')

      // Buttons
      tl.from('.hero-buttons', { scale: 0.8, opacity: 0, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.2')

      // Socials
      tl.from('.hero-socials a', {
        y: 10, opacity: 0, stagger: 0.1, duration: 0.4, ease: 'power2.out'
      }, '-=0.2')

      // Scroll indicator bounce
      gsap.to('.scroll-indicator', {
        y: 8, duration: 1, ease: 'power1.inOut', yoyo: true, repeat: -1
      })
    }, heroRef.current)

    return () => ctx.revert()
  }, [])

  // Typewriter effect
  useEffect(() => {
    const tw = typewriterRef.current
    const interval = setInterval(() => {
      const currentRole = roles[tw.roleIndex]

      if (!tw.deleting) {
        tw.charIndex++
        setTypedText(currentRole.substring(0, tw.charIndex))
        if (tw.charIndex === currentRole.length) {
          tw.deleting = true
          // Pause before deleting
          clearInterval(interval)
          setTimeout(() => {
            const delInterval = setInterval(() => {
              tw.charIndex--
              setTypedText(currentRole.substring(0, tw.charIndex))
              if (tw.charIndex === 0) {
                tw.deleting = false
                tw.roleIndex = (tw.roleIndex + 1) % roles.length
                clearInterval(delInterval)
              }
            }, 40)
          }, 2000)
        }
      }
    }, 80)

    return () => clearInterval(interval)
  }, [])

  const nameChars = 'Arya Borhade'.split('').map((char, i) => (
    <span key={i} className="char">{char === ' ' ? '\u00A0' : char}</span>
  ))

  return (
    <section className="hero" id="home" ref={heroRef}>
      <ThreeHero />

      <div className="hero-content">
        <span className="hero-eyebrow">AI Engineer & CS Student</span>
        <h1 className="hero-name">{nameChars}</h1>
        <div className="hero-typewriter">
          I'm a <span className="typed-text">{typedText}</span>
          <span className="cursor-blink" />
        </div>
        <p className="hero-tagline">
          AI & Data Science enthusiast building intelligent, scalable solutions through code and analytics.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-solid" onClick={(e) => {
            e.preventDefault()
            document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            View My Work
          </a>
          <a
            href="https://drive.google.com/file/d/1rKnzQI7dpFhmQpHeNmZ7khfK_Vt7yQRb/view?usp=sharing"
            className="btn-ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiDownload /> Download Resume
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/arya20072004" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href="https://www.linkedin.com/in/arya-borhade-a483bb2b2/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll</span>
        <FiArrowDown className="scroll-arrow" />
      </div>
    </section>
  )
}

export default Hero
