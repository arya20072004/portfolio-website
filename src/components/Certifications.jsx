import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiAward } from 'react-icons/fi'
import { HiOutlineTrophy } from 'react-icons/hi2'
import '../styles/Certifications.css'

gsap.registerPlugin(ScrollTrigger)

const certifications = [
  {
    icon: <FiAward />,
    title: "HackMITWPU'24 Ideathon",
    subtitle: 'Certificate of Participation',
    issuer: 'MIT World Peace University — 2024',
  },
  {
    icon: <HiOutlineTrophy />,
    title: 'SIH 2025 — Top 100',
    subtitle: 'Ranked among Top 100 teams at MIT-WPU Smart India Hackathon (University Internal)',
    issuer: '2025',
  },
  {
    icon: <HiOutlineTrophy />,
    title: 'SIH 2024 — Nominated',
    subtitle: 'Nominated for MIT-WPU Smart India Hackathon (University Internal)',
    issuer: '2024',
  },
]

function Certifications() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.certifications .section-header', {
        y: 30, opacity: 0, duration: 0.7,
        scrollTrigger: { trigger: '#certifications', start: 'top 80%' }
      })
      gsap.from('.cert-card', {
        y: 30, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: '.certifications-grid', start: 'top 85%' }
      })
    }, sectionRef.current)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section certifications" id="certifications" ref={sectionRef}>
      <div className="section-header" style={{ textAlign: 'center' }}>
        <span className="section-label">Recognition</span>
        <h2 className="section-title">Certifications & Achievements</h2>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          Highlights from hackathons and competitions.
        </p>
      </div>

      <div className="certifications-grid">
        {certifications.map((cert, i) => (
          <div className="cert-card" key={i}>
            <div className="cert-icon">{cert.icon}</div>
            <h3 className="cert-title">{cert.title}</h3>
            <p className="cert-subtitle">{cert.subtitle}</p>
            <span className="cert-issuer">{cert.issuer}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Certifications
