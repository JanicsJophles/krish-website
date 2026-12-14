'use client';

import { hostedProjects } from '@/lib/hosted-projects';
import type { LabView } from '@/lib/homelab-scene';

export default function HostedProjects({ view }: { view: LabView }) {
  const entries = hostedProjects.filter(project => view === 'network' || project.city === view);
  return (
    <section className="hosted-projects" aria-labelledby="hosted-title">
      <div className="hosted-heading"><h3 id="hosted-title">What runs here.</h3><p>The projects, and the infrastructure behind them.</p></div>
      <div className="hosted-grid">
        {entries.map(entry => (
          <article className="hosted-entry" key={entry.name}>
            <div className="hosted-entry-heading"><h4>{entry.name}</h4><span>{entry.city === 'austin' ? 'Project ATLAS' : 'Project FADE'}</span></div>
            <p className="hosted-role">{entry.role}</p>
            <p>{entry.description}</p>
            <div className="hosted-links">
            {entry.project && <a href={`#project-${entry.project}`} onClick={() => {
              const target = document.getElementById(`project-${entry.project}`);
              if (target instanceof HTMLDetailsElement) target.open = true;
            }}>{entry.name === 'Build runners' ? 'Explore Undervid' : `Explore ${entry.name}`} <span aria-hidden="true">↓</span></a>}
            {'url' in entry && <a href={entry.url} target="_blank" rel="noopener noreferrer">{new URL(entry.url).hostname} <span aria-hidden="true">↗</span></a>}
            </div>
          </article>
        ))}
      </div>
      <p className="hosted-footnote">Deployment snapshot · October 6, 2026. This is a project map, not a live status page.</p>
    </section>
  );
}
