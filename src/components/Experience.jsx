import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Experience.css'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    role: 'Web Developer',
    company: 'Prospero Personal Finance Services',
    duration: 'May 2025 — Aug 2025',
    points: [
      'Designed and developed a fully responsive, multi-page financial services website solo — covering Home, About, Services, Blog, and Contact pages with an integrated lead capture form',
      'Engineered 13+ interactive financial calculators (SIP, EMI, PPF, CAGR, Lumpsum, Retirement Planner, FD, RD, and more), transforming the site from a static brochure into a functional financial tool',
      'Executed a full backend migration from PHP/MySQL (Hostinger) to Node.js serverless + PostgreSQL (Supabase) + Vercel, resolving multiple deployment-blocking bugs and modernizing the entire infrastructure',
      'Maintained clean UI/UX principles and cross-device responsiveness throughout, collaborating directly with the client on branding, content structure, and functional requirements',
    ],
  },
  {
    role: 'Guest Relations Executive',
    company: 'Journey Story',
    duration: 'May 2025 — June 2025',
    points: [
      'Led guest outreach and relationship management for a fast-growing podcast featuring entrepreneurs, innovators, and thought leaders across tech, business, and spirituality',
      'Designed and executed personalized outreach strategies to identify and secure high-impact guests, managing all communication from first contact to post-recording follow-up',
      'Coordinated end-to-end logistics for studio shoots — scheduling, briefing, and ensuring a professional experience for every guest across YouTube, Spotify, and LinkedIn',
      'Developed repeatable outreach and coordination workflows that improved consistency and reduced per-guest management overhead',
    ],
  },
]

function Experience() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.experience .section-header', {
        y: 30, opacity: 0, duration: 0.7,
        scrollTrigger: { trigger: '#experience', start: 'top 80%' }
      })

      // Timeline line draws itself
      gsap.from('.timeline-line', {
        scaleY: 0, duration: 1.5, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 80%',
          end: 'bottom 60%',
          scrub: 1,
        }
      })

      // Cards alternate slide-in
      const items = gsap.utils.toArray('.timeline-item')
      items.forEach((item, i) => {
        const fromX = i % 2 === 0 ? -60 : 60
        gsap.from(item, {
          x: fromX, opacity: 0, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: item, start: 'top 85%' }
        })
      })
    }, sectionRef.current)

    return () => ctx.revert()
  }, [])

  return (
    <section className="section experience" id="experience" ref={sectionRef}>
      <div className="section-header" style={{ textAlign: 'center' }}>
        <span className="section-label">Where I've Worked</span>
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          Professional experiences that shaped my skills.
        </p>
      </div>

      <div className="timeline">
        <div className="timeline-line"></div>
        {experiences.map((exp, i) => (
          <div className="timeline-item" key={i}>
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <h3 className="timeline-role">{exp.role}</h3>
                <span className="timeline-duration">{exp.duration}</span>
              </div>
              <p className="timeline-company">{exp.company}</p>
              <ul className="timeline-points">
                {exp.points.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
