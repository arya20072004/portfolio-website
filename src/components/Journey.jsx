import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { chapters } from '../content'

gsap.registerPlugin(ScrollTrigger)

function Chapter({ chapter }) {
  return (
    <article className="chapter" id={chapter.id} aria-labelledby={`${chapter.id}-title`}>
      <div className="chapter-copy">
        <p className="eyebrow chapter-period">
          {chapter.label} <span>{chapter.place} · {chapter.period}</span>
        </p>
        <h3 id={`${chapter.id}-title`}>{chapter.title}</h3>
        {chapter.institution && <p className="chapter-institution">{chapter.institution}</p>}
        <p className="chapter-description">{chapter.copy}</p>
        {chapter.roles && (
          <ul className="chapter-roles">
            {chapter.roles.map(({ title, period }) => (
              <li key={title}><span>{title}</span><small>{period}</small></li>
            ))}
          </ul>
        )}
        {chapter.link && <a className="text-link" href={chapter.link.href}>{chapter.link.label}</a>}
      </div>
      <div className={`chapter-plate chapter-plate--${chapter.theme}`} aria-hidden="true">
        <div className="chapter-plate-inner">
          <span className="eyebrow plate-place">{chapter.place}</span>
          <div className="plate-display">
            {chapter.display.map((line) => <span key={line}>{line}</span>)}
          </div>
          <span className="plate-caption">{chapter.caption}</span>
        </div>
      </div>
    </article>
  )
}

export default function Journey() {
  const sectionRef = useRef(null)
  const [activeId, setActiveId] = useState(chapters[0].id)

  useEffect(() => {
    const section = sectionRef.current
    const scenes = Array.from(section.querySelectorAll('.chapter'))
    const motion = gsap.matchMedia()
    motion.add('all', () => {
      scenes.forEach((scene) => {
        ScrollTrigger.create({
          trigger: scene,
          start: 'top 38%',
          end: 'bottom 38%',
          onToggle: ({ isActive }) => {
            if (isActive) setActiveId(scene.id)
          },
        })
      })
    }, section)

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      scenes.forEach((scene) => {
        gsap.from(scene.querySelector('.chapter-plate-inner'), {
          clipPath: 'inset(0 0 15% 0)',
          y: 20,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: scene, start: 'top 82%', once: true },
          clearProps: 'clipPath,transform',
        })
      })
    }, section)

    return () => motion.revert()
  }, [])

  return (
    <section className="journey" id="journey" ref={sectionRef} aria-labelledby="journey-title">
      <div className="page-width">
        <header className="section-heading">
          <p className="eyebrow">Journey</p>
          <h2 id="journey-title">From the classroom<br /><em>to client work.</em></h2>
        </header>
        <div className="journey-layout" id="education">
          <nav className="chapter-index" aria-label="Journey chapters">
            <p className="eyebrow">Chapters</p>
            <ol>
              {chapters.map((chapter, index) => (
                <li key={chapter.id}>
                  <a href={`#${chapter.id}`} aria-current={activeId === chapter.id ? 'location' : undefined}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {chapter.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="chapter-list">
            {chapters.map((chapter) => <Chapter chapter={chapter} key={chapter.id} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
