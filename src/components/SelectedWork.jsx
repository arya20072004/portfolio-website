import { projects } from '../content'

const specimenSource = 'https://commons.wikimedia.org/wiki/File:Guignardia_bidwellii_(black_rot)_on_grape_1.jpg'

function Pipeline({ stages, branched = false }) {
  return (
    <ol className={`pipeline${branched ? ' pipeline--branched' : ''}`} aria-label="Pipeline stages">
      {stages.map((stage, index) => (
        <li key={stage}>
          <span className="pipeline-step" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <span>{stage}</span>
        </li>
      ))}
    </ol>
  )
}

function ProjectDetails({ project }) {
  return (
    <div className="project-copy">
      <p className="eyebrow">{project.discipline}</p>
      <h3 id={`${project.id}-title`}>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      <p>{project.contribution}</p>
      <p>{project.decision}</p>
      <ul className="project-stack" aria-label="Technologies">
        {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
      </ul>
      <a className="text-link" href={project.source} aria-label={`View ${project.title} on GitHub`}>
        View source on GitHub
      </a>
    </div>
  )
}

function FeaturedProject({ project }) {
  return (
    <article className="project project-feature" id={project.id} aria-labelledby={`${project.id}-title`}>
      <div>
        <figure className="specimen">
          <img
            src="/editorial/grape-leaf.webp"
            alt="Grape leaf with dark-spotted lesions from black rot"
            width="1260"
            height="794"
            loading="lazy"
          />
          <figcaption>
            <span>Reference specimen · Black rot on grape leaf</span>
            <span className="specimen-credit">
              <a href={specimenSource}>Clemson University – USDA Cooperative Extension Slide Series, Bugwood.org</a>
              {' · '}
              <a href="https://creativecommons.org/licenses/by/3.0/us/">CC BY 3.0 US</a>
              {' · Cropped'}
            </span>
          </figcaption>
        </figure>
        <div className="feature-pipeline">
          <p className="eyebrow">From image to prediction</p>
          <Pipeline stages={project.stages} />
        </div>
      </div>
      <ProjectDetails project={project} />
    </article>
  )
}

function ProjectRow({ project, reverse }) {
  return (
    <article
      className={`project project-row${reverse ? ' project-row--reverse' : ''}`}
      id={project.id}
      aria-labelledby={`${project.id}-title`}
    >
      <figure className={`project-diagram project-diagram--${project.id}`}>
        <div className="diagram-body">
          <p className="eyebrow">System diagram</p>
          <Pipeline stages={project.stages} branched={project.id === 'fps-analytics'} />
          <p className="diagram-note">{project.diagramNote}</p>
        </div>
      </figure>
      <ProjectDetails project={project} />
    </article>
  )
}

export default function SelectedWork() {
  const [featured, ...otherProjects] = projects

  return (
    <section className="work page-width" id="projects" aria-labelledby="projects-title">
      <header className="section-heading">
        <h2 id="projects-title">Selected <em>work.</em></h2>
      </header>
      <FeaturedProject project={featured} />
      {otherProjects.map((project, index) => (
        <ProjectRow key={project.id} project={project} reverse={index === 0} />
      ))}
    </section>
  )
}
