import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiMapPin, FiMail, FiGlobe } from 'react-icons/fi'
import { HiOutlineAcademicCap } from 'react-icons/hi'
import '../styles/About.css'

gsap.registerPlugin(ScrollTrigger)

const infoItems = [
  { icon: <FiMapPin />, label: 'Location', value: 'Pune, Maharashtra, India' },
  { icon: <FiMail />, label: 'Email', value: 'aryadespo@gmail.com' },
  { icon: <FiGlobe />, label: 'Languages', value: 'English, Hindi, Marathi' },
  { icon: <HiOutlineAcademicCap />, label: 'Education', value: 'B.Tech CSE (AI & DS)' },
]

const stats = [
  { number: '5+', label: 'Projects' },
  { number: '2', label: 'Internships' },
  { number: '8.61', label: 'CGPA' },
  { number: 'Top 100', label: 'SIH 2025' },
]

function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header
      gsap.from('.about .section-header', {
        y: 30, opacity: 0, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: '#about', start: 'top 80%' }
      })

      // Photo
      gsap.from('.about-photo-wrapper', {
        scale: 0.8, opacity: 0, duration: 0.8, ease: 'back.out(1.7)',
        scrollTrigger: { trigger: '#about', start: 'top 70%' }
      })

      // Bio paragraphs stagger
      gsap.from('.about-bio p, .about-info-item', {
        y: 20, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: '.about-bio', start: 'top 80%' }
      })

      // Stat cards
      gsap.from('.stat-card', {
        y: 30, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: '.about-stats', start: 'top 85%' }
      })
    }, sectionRef.current)

    return () => ctx.revert()
  }, [])

  return (
    <section className="section about" id="about" ref={sectionRef}>
      <div className="section-header">
        <span className="section-label">Get To Know Me</span>
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">A glimpse into who I am and what drives me.</p>
      </div>

      <div className="about-grid">
        <div className="about-photo-wrapper">
          <div className="about-photo-ring">
            <div className="about-photo-ring-inner">
              <img src="/profile.jpg" alt="Arya Sandeep Borhade" className="about-photo" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="about-bio">
          <p>
            I build <span className="highlight">data-driven applications</span> that turn raw data into actionable insights,
            with projects spanning <span className="highlight">sentiment analysis</span>, financial advisory systems,
            and analytics dashboards.
          </p>
          <p>
            With a strong foundation in <span className="highlight">AI, machine learning, and web development</span>,
            I focus on creating solutions that are not just functional but practical and scalable.
          </p>
          <p>
            My goal is to engineer <span className="highlight">intelligent systems</span> that solve real-world
            problems efficiently and make technology more accessible.
          </p>

          <div className="about-info-items">
            {infoItems.map((item, i) => (
              <div className="about-info-item" key={i}>
                <div className="about-info-icon">{item.icon}</div>
                <div>
                  <div className="about-info-label">{item.label}</div>
                  <div className="about-info-value">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-stats">
          {stats.map((stat, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
