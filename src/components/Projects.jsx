import { useEffect, useRef } from 'react'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import '../styles/Projects.css'

const projects = [
  {
    emoji: '💰',
    title: 'AI-Powered Personal Financial Advisor',
    description: 'An intelligent financial advisory system for students providing personalized budgeting, savings, and investment recommendations using machine learning and data analysis techniques.',
    stack: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'NumPy'],
    github: '#',
    demo: '#',
  },
  {
    emoji: '🐦',
    title: 'Sentiment Analysis on Twitter Data',
    description: 'A sentiment analysis model trained on 1.6 million tweets to classify user opinions as positive or negative using natural language processing techniques.',
    stack: ['Python', 'NLTK', 'Scikit-learn', 'Pandas'],
    github: '#',
    demo: '#',
  },
  {
    emoji: '🎮',
    title: 'FPS Game Analytics & Winner Prediction System',
    description: 'Data pipeline and predictive model to analyze gameplay data and predict match outcomes using a Random Forest classifier, with an interactive dashboard for visualization.',
    stack: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'Data Pipelines'],
    github: '#',
    demo: '#',
  },
  {
    emoji: '📊',
    title: 'AI-Based Social Media Trend Analysis',
    description: 'System to analyze social media data and identify trending topics using data analytics and visualization techniques.',
    stack: ['Python', 'Pandas', 'Data Visualization Libraries'],
    github: '#',
    demo: '#',
  },
  {
    emoji: '🌾',
    title: 'Crop Disease Prediction System',
    description: 'AI-based system to detect crop diseases from input data and provide actionable recommendations with prediction history and future forecasts.',
    stack: ['Python', 'Streamlit', 'Machine Learning', 'Pandas', 'NumPy'],
    github: '#',
    demo: '#',
  },
]

function Projects() {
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
    <section className="section" id="projects" ref={sectionRef}>
      <div className="section-header fade-in">
        <span className="section-label">What I've Built</span>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">A selection of projects I've worked on.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <article className="project-card fade-in" key={i}>
            <span className="project-emoji">{project.emoji}</span>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-stack">
              {project.stack.map((tech, j) => (
                <span className="project-stack-pill" key={j}>{tech}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub`}>
                <FiGithub /> Code
              </a>
              <a href={project.demo} className="project-link" target="_blank" rel="noopener noreferrer" aria-label={`${project.title} Demo`}>
                <FiExternalLink /> Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
