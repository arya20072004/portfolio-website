import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import '../styles/Projects.css'

gsap.registerPlugin(ScrollTrigger)

const gradients = [
  'linear-gradient(90deg, #6C63FF, #00D4AA)',
  'linear-gradient(90deg, #FF6B6B, #6C63FF)',
  'linear-gradient(90deg, #00D4AA, #0088FF)',
  'linear-gradient(90deg, #6C63FF, #FF6BFF)',
  'linear-gradient(90deg, #00D4AA, #6C63FF)',
]

const projects = [
  {
    emoji: '🌾',
    title: 'Crop Disease Prediction System',
    description: 'AI-based system to detect crop diseases from input data and provide actionable recommendations with prediction history and future forecasts.',
    stack: ['Python', 'Streamlit', 'Machine Learning', 'Pandas', 'NumPy'],
    github: '#',
    demo: '#',
    featured: true,
  },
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
]

function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.projects .section-header', {
        y: 30, opacity: 0, duration: 0.7,
        scrollTrigger: { trigger: '#projects', start: 'top 80%' }
      })

      gsap.from('.project-card', {
        y: 40, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: '.projects-grid', start: 'top 85%' }
      })
    }, sectionRef.current)
    return () => ctx.revert()
  }, [])

  // Separate featured and regular
  const featured = projects.find(p => p.featured)
  const regular = projects.filter(p => !p.featured)

  return (
    <section className="section projects" id="projects" ref={sectionRef}>
      <div className="section-header">
        <span className="section-label">What I've Built</span>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">A selection of projects I've worked on.</p>
      </div>

      <div className="projects-grid">
        {/* Featured project */}
        {featured && (
          <article className="project-card featured">
            <div className="project-body">
              <span className="featured-label">⭐ Featured Project</span>
              <span className="project-emoji">{featured.emoji}</span>
              <h3 className="project-title">{featured.title}</h3>
              <p className="project-description">{featured.description}</p>
              <div className="project-stack">
                {featured.stack.map((tech, j) => (
                  <span className="project-stack-pill" key={j}>{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={featured.github} className="project-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <FiGithub /> Code
                </a>
                <a href={featured.demo} className="project-link" target="_blank" rel="noopener noreferrer" aria-label="Demo">
                  <FiExternalLink /> Demo
                </a>
              </div>
            </div>
          </article>
        )}

        {/* Regular projects */}
        {regular.map((project, i) => (
          <article className="project-card" key={i}>
            <div className="project-banner" style={{ background: gradients[i % gradients.length] }} />
            <div className="project-body">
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
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
