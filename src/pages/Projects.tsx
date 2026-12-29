import { Link } from 'react-router-dom'
import Picture from '../components/Picture.tsx'
import { links } from '../data/links.ts'
import { projects, type Project } from '../data/projects.ts'
import './Projects.css'

type ProjectListProps = {
  selected?: string
}

export function ProjectList({ selected }: ProjectListProps) {
  return (
    <section className="project-list">
      <h1 className="title">My Projects</h1>
      <p className="projects__more">
        Find more of my work not featured here on my{' '}
        <a href={links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </p>
      <ul className="projects">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              to={`/projects/${project.slug}`}
              className={`project-card ${project.slug === selected ? 'project-card--open' : ''}`}
              aria-current={project.slug === selected ? 'true' : undefined}
            >
              <h2>{project.name}</h2>
              <p>{project.summary}</p>
              {project.inProgress && <span className="project-card__status">In-Progress</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

type ProjectDetailProps = {
  project: Project
  showBack?: boolean
}

export function ProjectDetail({ project, showBack }: ProjectDetailProps) {
  return (
    <article className="project">
      {showBack && (
        <Link className="project__back" to="/projects">
          ← All projects
        </Link>
      )}
      <h2 className="subtitle">{project.name}</h2>
      <ul className="project__tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <Picture src={project.image} still={project.still} alt={project.imageAlt} />

      <h3>About</h3>
      <p>{project.about}</p>
      <p className="project__links">
        {project.links.map((link) => (
          <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
            {link.name}
          </a>
        ))}
      </p>

      <h3>Process</h3>
      {project.process.map((text) => (
        <p key={text}>{text}</p>
      ))}

      <h3>Result</h3>
      {project.result.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </article>
  )
}
