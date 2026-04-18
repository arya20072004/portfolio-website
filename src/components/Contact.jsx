import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import emailjs from '@emailjs/browser'
import { FiMail, FiMapPin, FiSend, FiDownload } from 'react-icons/fi'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import '../styles/Contact.css'

gsap.registerPlugin(ScrollTrigger)

// TODO: Replace with your EmailJS credentials
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const socialCards = [
  {
    icon: <FaLinkedinIn />,
    label: 'LinkedIn',
    value: 'Arya Borhade',
    href: 'https://www.linkedin.com/in/arya-borhade-a483bb2b2/',
  },
  {
    icon: <FaGithub />,
    label: 'GitHub',
    value: 'arya20072004',
    href: 'https://github.com/arya20072004',
  },
  {
    icon: <FiMail />,
    label: 'Email',
    value: 'aryadespo@gmail.com',
    href: 'mailto:aryadespo@gmail.com',
  },
  {
    icon: <FiDownload />,
    label: 'Resume',
    value: 'Download PDF',
    href: 'https://drive.google.com/file/d/1rKnzQI7dpFhmQpHeNmZ7khfK_Vt7yQRb/view?usp=sharing',
  },
]

function Contact() {
  const formRef = useRef(null)
  const sectionRef = useRef(null)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-intro', {
        y: 30, opacity: 0, duration: 0.7,
        scrollTrigger: { trigger: '#contact', start: 'top 80%' }
      })
      gsap.from('.contact-card', {
        y: 20, opacity: 0, duration: 0.5, stagger: 0.1,
        scrollTrigger: { trigger: '.contact-cards', start: 'top 85%' }
      })
      gsap.from('.contact-form-wrapper', {
        y: 30, opacity: 0, duration: 0.7,
        scrollTrigger: { trigger: '.contact-form-wrapper', start: 'top 85%' }
      })
    }, sectionRef.current)
    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus({ type: 'success', message: "Message sent successfully! I'll get back to you soon." })
      formRef.current.reset()
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again or email me directly.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="section" id="contact" ref={sectionRef}>
      <div className="contact-intro">
        <span className="section-label">Get In Touch</span>
        <h2 className="contact-heading">Let's build something together</h2>
        <p className="contact-subtext">
          Open to AI/ML internships and research collaborations — Summer/Fall 2026
        </p>
      </div>

      <div className="contact-cards">
        {socialCards.map((card, i) => (
          <a
            key={i}
            href={card.href}
            className="contact-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="contact-card-icon">{card.icon}</div>
            <span className="contact-card-label">{card.label}</span>
            <span className="contact-card-value">{card.value}</span>
          </a>
        ))}
      </div>

      <div className="contact-form-wrapper">
        <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="contact-name">Name</label>
            <input type="text" id="contact-name" name="from_name" placeholder="Your name" required />
          </div>
          <div className="form-group">
            <label htmlFor="contact-email">Email</label>
            <input type="email" id="contact-email" name="from_email" placeholder="your@email.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="contact-subject">Subject</label>
            <input type="text" id="contact-subject" name="subject" placeholder="What's this about?" required />
          </div>
          <div className="form-group">
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" placeholder="Tell me more..." rows="5" required></textarea>
          </div>
          <button type="submit" className="form-submit" disabled={loading}>
            {loading ? (<><span className="spinner"></span>Sending...</>) : (<><FiSend /> Send Message</>)}
          </button>
          {status.message && <div className={`form-status ${status.type}`}>{status.message}</div>}
        </form>
      </div>
    </section>
  )
}

export default Contact
