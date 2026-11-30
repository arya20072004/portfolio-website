import { useEffect } from 'react'
import Journey from './components/Journey'
import SelectedWork from './components/SelectedWork'
import { contact } from './content'

const punePhotoSource = 'https://commons.wikimedia.org/wiki/File:Shaniwar_Wada_Main_Gate_01.jpg'

function App() {
  useEffect(() => {
    const { hash } = window.location
    const target = hash && document.getElementById(hash.slice(1))
    if (!target) return

    const frame = window.requestAnimationFrame(() => {
      if (window.location.hash === hash) target.scrollIntoView()
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="masthead page-width" id="home">
        <a className="wordmark" href="#home">Arya Borhade</a>
        <nav aria-label="Main navigation">
          <a href="#journey">Journey</a>
          <a href="#projects">Selected Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero page-width" id="about" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-location">Pune, India</p>
            <h1 id="hero-title">Arya <em>Borhade</em></h1>
            <p className="hero-role">Applied AI &amp; Data Engineering</p>
            <p className="hero-intro">
              I build machine learning systems end to end, from preparing messy data
              to serving predictions through an API.
            </p>
            <div className="hero-actions">
              <a className="action action-primary" href="#journey">Explore the journey</a>
              <a className="action action-secondary" href="#projects">View selected work</a>
            </div>
          </div>

          <figure className="hero-figure">
            <div className="hero-image">
              <img
                src="/editorial/shaniwar-wada.webp"
                alt="The fortified stone gate of Shaniwar Wada in Pune"
                width="1200"
                height="900"
                fetchPriority="high"
              />
            </div>
            <figcaption>
              <span>Shaniwar Wada, Pune</span>
              <a href={punePhotoSource}>Photograph by Pravega</a>
            </figcaption>
          </figure>
        </section>

        <Journey />
        <SelectedWork />
      </main>

      <footer className="contact" id="contact">
        <div className="page-width contact-inner">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let’s talk.</h2>
            <p>For roles and conversations in applied AI and data engineering.</p>
          </div>
          <ul className="contact-links" aria-label="Contact links">
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a href={contact.linkedin}>LinkedIn</a></li>
            <li><a href={contact.github}>GitHub</a></li>
          </ul>
        </div>
        <div className="page-width colophon">
          <span>Arya Borhade · Pune, India</span>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </>
  )
}

export default App
