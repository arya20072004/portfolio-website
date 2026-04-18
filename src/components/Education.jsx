import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HiOutlineAcademicCap } from 'react-icons/hi'
import { FiCalendar, FiAward } from 'react-icons/fi'
import '../styles/Education.css'

gsap.registerPlugin(ScrollTrigger)

function Education() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.education .section-header', {
        y: 30, opacity: 0, duration: 0.7,
        scrollTrigger: { trigger: '#education', start: 'top 80%' }
      })
      gsap.from('.education-card', {
        y: 40, opacity: 0, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: '.education-card', start: 'top 85%' }
      })
    }, sectionRef.current)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section education" id="education" ref={sectionRef}>
      <div className="section-header" style={{ textAlign: 'center' }}>
        <span className="section-label">My Academic Journey</span>
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          Building a strong academic foundation in AI & Data Science.
        </p>
      </div>

      <div className="education-card">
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
