import { useEffect, useRef } from 'react'
import {
  FiCode, FiLayout, FiDatabase, FiCpu, FiTool, FiUsers
} from 'react-icons/fi'
import {
  SiPython, SiCplusplus, SiHtml5, SiCss, SiReact,
  SiFlask, SiMysql, SiScikitlearn, SiPandas, SiNumpy,
  SiStreamlit, SiGit
} from 'react-icons/si'
import { VscCode } from 'react-icons/vsc'
import '../styles/Skills.css'

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <FiCode />,
    skills: [
      { name: 'Python', icon: <SiPython /> },
      { name: 'C++', icon: <SiCplusplus /> },
    ],
  },
  {
    title: 'Frontend',
    icon: <FiLayout />,
    skills: [
      { name: 'HTML', icon: <SiHtml5 /> },
      { name: 'CSS', icon: <SiCss /> },
      { name: 'React', icon: <SiReact /> },
    ],
  },
  {
    title: 'Backend & Database',
    icon: <FiDatabase />,
    skills: [
      { name: 'Flask', icon: <SiFlask /> },
      { name: 'MySQL', icon: <SiMysql /> },
    ],
  },
  {
    title: 'ML & Data Science',
    icon: <FiCpu />,
    skills: [
      { name: 'Scikit-learn', icon: <SiScikitlearn /> },
      { name: 'Pandas', icon: <SiPandas /> },
      { name: 'NumPy', icon: <SiNumpy /> },
      { name: 'Streamlit', icon: <SiStreamlit /> },
    ],
  },
  {
    title: 'Tools',
    icon: <FiTool />,
    skills: [
      { name: 'Git', icon: <SiGit /> },
      { name: 'VS Code', icon: <VscCode /> },
    ],
  },
  {
    title: 'Soft Skills',
    icon: <FiUsers />,
    skills: [
      { name: 'Teamwork', icon: <span>🤝</span> },
      { name: 'Leadership', icon: <span>🎯</span> },
      { name: 'Problem Solving', icon: <span>💡</span> },
    ],
  },
]

function Skills() {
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
    <section className="section" id="skills" ref={sectionRef}>
      <div className="section-header fade-in">
        <span className="section-label">What I Work With</span>
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-subtitle">Tools and technologies I use to bring ideas to life.</p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((cat, i) => (
          <div className="skill-card fade-in" key={i}>
            <div className="skill-card-icon">{cat.icon}</div>
            <h3 className="skill-card-title">{cat.title}</h3>
            <div className="skill-pills">
              {cat.skills.map((skill, j) => (
                <span className="skill-pill" key={j}>
                  <span className="pill-icon">{skill.icon}</span>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
