import { useEffect, useRef } from 'react'
import { FiAward } from 'react-icons/fi'
import { HiOutlineTrophy } from 'react-icons/hi2'
import '../styles/Certifications.css'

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

  return (
    <section className="section" id="certifications" ref={sectionRef}>
      <div className="section-header fade-in">
        <span className="section-label">Recognition</span>
        <h2 className="section-title">Certifications & Achievements</h2>
        <p className="section-subtitle">Highlights from hackathons and competitions.</p>
      </div>

      <div className="certifications-grid">
        {certifications.map((cert, i) => (
          <div className="cert-card fade-in" key={i}>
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
