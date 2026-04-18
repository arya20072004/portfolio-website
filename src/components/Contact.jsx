import { useState, useRef, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import '../styles/Contact.css'

// TODO: Replace with your EmailJS credentials
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const contactInfo = [
  {
    icon: <FiMail />,
    label: 'Email',
    value: 'aryadespo@gmail.com',
    href: 'mailto:aryadespo@gmail.com',
  },
  {
    icon: <FiMapPin />,
    label: 'Location',
    value: 'Pune, Maharashtra, India',
    href: null,
  },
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
]

function Contact() {
  const formRef = useRef(null)
  const sectionRef = useRef(null)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll('.fade-in')
    elements?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      setStatus({ type: 'success', message: 'Message sent successfully! I\'ll get back to you soon.' })
      formRef.current.reset()
    } catch (error) {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again or email me directly.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="section" id="contact" ref={sectionRef}>
      <div className="section-header fade-in">
        <span className="section-label">Let's Connect</span>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Have a project in mind or just want to say hi? Reach out!</p>
      </div>

      <div className="contact-container">
        <div className="contact-info fade-in">
          <p className="contact-info-text">
            I'm always open to discussing new projects, creative ideas, or opportunities
            to be part of something great. Feel free to reach out!
          </p>
          {contactInfo.map((item, i) => (
            <div className="contact-info-item" key={i}>
              <div className="contact-info-icon">{item.icon}</div>
              <div>
                <div className="contact-info-label">{item.label}</div>
                <div className="contact-info-value">
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer">{item.value}</a>
                  ) : (
                    item.value
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <form className="contact-form fade-in" ref={formRef} onSubmit={handleSubmit}>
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
            {loading ? (
              <>
                <span className="spinner"></span>
                Sending...
              </>
            ) : (
              <>
                <FiSend /> Send Message
              </>
            )}
          </button>

          {status.message && (
            <div className={`form-status ${status.type}`}>
              {status.message}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
