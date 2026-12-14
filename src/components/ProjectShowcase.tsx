import { contact, projects } from '@/lib/portfolio-content';

export default function ProjectShowcase() {
  return (
    <section id="work" className="work-section" aria-labelledby="work-title">
      <div className="section-heading"><h2 id="work-title">Things I’ve built.</h2><a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
      <div className="project-showcase">
        {projects.map(project => (
          <details className="project-disclosure" id={`project-${project.slug}`} key={project.slug}>
            <summary className="project-row">
              <span className="project-glyph" aria-hidden="true">{project.glyph}</span>
              <span className="project-summary"><span className="project-name">{project.title}</span><span className="project-description">{project.description}</span></span>
              <span className="project-medium">{project.medium}</span>
              <span className="project-expand" aria-hidden="true">+</span>
            </summary>
            <div className="project-expanded">
              <p className="project-stack">{project.technologies.join(' / ')}</p>
              <ul>{project.points.map(point => <li key={point}>{point}</li>)}</ul>
              {project.url && <a className="project-visit" href={project.url} target="_blank" rel="noopener noreferrer">{project.slug === 'swiftplay' ? 'View on GitHub' : `Visit ${project.title}`} ↗</a>}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
