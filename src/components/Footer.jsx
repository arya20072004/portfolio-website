import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <span className="footer-logo">
          Arya<span className="dot">.</span>
        </span>
        <p className="footer-tagline">AI Engineer • Data Science Enthusiast</p>
        <div className="footer-socials">
          <a href="https://github.com/arya20072004" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href="https://www.linkedin.com/in/arya-borhade-a483bb2b2/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href="mailto:aryadespo@gmail.com" aria-label="Email">
            <FiMail />
          </a>
        </div>
        <div className="footer-divider"></div>
        <p className="footer-copyright">
          © 2025 Arya Sandeep Borhade. Built with <span className="heart">❤️</span> using React.
        </p>
      </div>
    </footer>
  )
}

export default Footer
