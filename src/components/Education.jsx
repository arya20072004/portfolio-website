import { useEffect, useRef } from 'react'
import { HiOutlineAcademicCap } from 'react-icons/hi'
import { FiCalendar, FiAward } from 'react-icons/fi'
import '../styles/Education.css'

function Education() {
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
    <section className="section" id="education" ref={sectionRef}>
      <div className="section-header fade-in">
        <span className="section-label">My Academic Journey</span>
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">Building a strong academic foundation in AI & Data Science.</p>
      </div>

      <div className="education-card fade-in">
        <div className="education-icon-wrapper">
          <HiOutlineAcademicCap />
        </div>
        <div className="education-info">
          <h3 className="education-degree">B.Tech in CSE — AI & Data Science</h3>
          <p className="education-institution">MIT World Peace University</p>
          <div className="education-meta">
            <span className="education-meta-item">
              <FiCalendar className="meta-icon" /> 2023 — 2027
            </span>
            <span className="education-meta-item">
              <FiAward className="meta-icon" /> CGPA: 8.61
            </span>
          </div>
          <p className="education-description">
            Specializing in Artificial Intelligence and Data Science, with coursework covering machine learning,
            deep learning, data analytics, algorithms, and software engineering. Actively involved in hackathons
            and building real-world AI projects alongside academics.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Education
