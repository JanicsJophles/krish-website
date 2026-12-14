import Link from 'next/link';
import { experiences } from '@/lib/portfolio-content';

export default function Experiences() {
  return (
    <main className="archive-page">
      <Link href="/" className="archive-back">← Back home</Link>
      <header className="archive-heading">
        <h1>Along the way.</h1>
        <p>Building products end to end, from mobile apps to the infrastructure behind them.</p>
      </header>
      <div className="experience-list">
        {experiences.map(experience => (
          <article key={experience.title} className="experience-row">
            <p className="experience-date">{experience.date}</p>
            <div>
              <h2>{experience.title}</h2>
              <p className="experience-role">{experience.role}</p>
              <p className="experience-summary">{experience.summary}</p>
              <details>
                <summary>What I built</summary>
                <ul>{experience.points.map(point => <li key={point}>{point}</li>)}</ul>
              </details>
            </div>
            <span className="experience-type">{experience.location}</span>
          </article>
        ))}
      </div>
      <section className="education-section" aria-labelledby="education-title">
        <h2 id="education-title">The University of Texas at Austin</h2>
        <p>B.S. in Computer Science</p>
        <p>TX Convergent · Forge Team Software Developer</p>
        <p>Telora Fellowship finalist · Z Fellows finalist</p>
        <p className="education-coursework">Coursework: Data Structures, Discrete Mathematics, Computer Architecture, Operating Systems.</p>
      </section>
    </main>
  );
}
