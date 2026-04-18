import { TypeAnimation } from 'react-type-animation'
import { FiGithub, FiLinkedin, FiDownload, FiMail } from 'react-icons/fi'
import '../styles/Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-greeting mono">Hello, I'm</span>
        <h1 className="hero-name">Arya Sandeep Borhade</h1>
        <div className="hero-typing">
          <span>I'm a </span>
          <span className="type-wrapper">
            <TypeAnimation
              sequence={[
                'AI Engineer',
                2000,
                'Data Science Enthusiast',
                2000,
                'Machine Learning Developer',
                2000,
                'Problem Solver',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </span>
        </div>
        <p className="hero-tagline">
          AI & Data Science enthusiast building intelligent, scalable solutions through code and analytics.
        </p>
        <div className="hero-buttons">
          <a href="#contact" className="btn-primary" onClick={(e) => {
            e.preventDefault()
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            <FiMail /> Get In Touch
          </a>
          <a
            href="https://drive.google.com/file/d/1rKnzQI7dpFhmQpHeNmZ7khfK_Vt7yQRb/view?usp=sharing"
            className="btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiDownload /> Resume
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

      <div className="hero-visual">
        <div className="orb-container">
          <div className="orb-ring orb-ring-1"></div>
          <div className="orb-ring orb-ring-2"></div>
          <div className="orb-ring orb-ring-3"></div>
          <div className="orb-photo">
            <img src="/profile.jpg" alt="Arya Sandeep Borhade" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
