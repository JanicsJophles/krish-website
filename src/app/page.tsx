import { AsciiGlobe } from '@/components/AsciiGlobe';
import { SocialHeader } from '@/components/SocialHeader';
import { contact, projects, work } from '@/lib/portfolio-content';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function Home() {
  return (
    <div id="top" className="portfolio">
      <a className="skip-link" href="#main">Skip to content</a>
      <SocialHeader />
      <main id="main">
        <section className="portfolio-hero" aria-labelledby="intro-title">
          <div className="hero-intro">
            <h1 id="intro-title">Krish<br />Vijayvergia<span className="name-period">.</span></h1>
            <div className="hero-bio">
              <p>Software engineer at <span className="current-company">Quacito</span>.</p>
              <p>I create tools to make my work more efficient, so I can be more lazy.</p>
            </div>
          </div>
          <div className="globe"><AsciiGlobe /></div>
        </section>

        <section id="work" className="entries-section" aria-labelledby="work-title">
          <h2 id="work-title">Work</h2>
          <ol className="entries">
            {work.map(item => (
              <li className="entry" key={item.company}>
                <p className="entry-meta">{item.date}</p>
                <div>
                  <h3>{item.url ? <a href={item.url} {...external}>{item.company} <span aria-hidden="true">↗</span></a> : item.company}</h3>
                  <p className="entry-role">{item.role}</p>
                  <p className="entry-summary">{item.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="entries-section" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          <ul className="entries">
            {projects.map(item => (
              <li className="entry" key={item.name}>
                <p className="entry-meta">{item.linkLabel ? <a href={item.url} {...external}>{item.linkLabel} <span aria-hidden="true">↗</span></a> : null}</p>
                <div>
                  <h3>{item.name}</h3>
                  <p className="entry-summary">{item.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="portfolio-footer">
        <nav aria-label="Contact links">
          <a href={contact.github} {...external}>GitHub <span aria-hidden="true">↗</span></a>
          <a href={contact.linkedin} {...external}>LinkedIn <span aria-hidden="true">↗</span></a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </nav>
      </footer>
    </div>
  );
}
