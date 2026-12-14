import Link from 'next/link';
import { contact } from '@/lib/portfolio-content';
import ProjectShowcase from '@/components/ProjectShowcase';
import { AsciiGlobe } from '@/components/AsciiGlobe';
import { SocialHeader } from '@/components/SocialHeader';
import HomelabMap from '@/components/HomelabMap';
import NowPlaying from '@/components/NowPlaying';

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
            <a href="#work" className="explore-link">Explore my work <span aria-hidden="true">↓</span></a>
          </div>
          <AsciiGlobe />
        </section>

        <HomelabMap />
        <NowPlaying />

        <ProjectShowcase />

        <section id="about" className="about-section" aria-labelledby="about-title">
          <h2 id="about-title">Still curious.</h2>
          <div className="about-copy"><p>I’m Krish, a CS student at UT Austin and software engineer at Quacito. I build employee engagement software and offline-first field-sales tools, and I’m the founder and sole engineer behind RackMind.</p><p>My projects connect AI to the things it can actually do: manage servers, understand screen recordings, automate native apps, and ship code. Most of that starts autonomously, on my homelab, while I’m on the beach prompting from my phone 10,000 miles away.</p><Link href="/experiences">More about my experience <span aria-hidden="true">↗</span></Link></div>
        </section>
      </main>
      <footer className="portfolio-footer">
        <p>Built with curiosity.<br /><span>Served from my homelab in Austin.</span></p>
        <nav aria-label="Social links"><a href={`mailto:${contact.email}`}>Email ↗</a><a href="https://github.com/JanicsJophles" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/krishvijayvergia" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://www.strava.com/athletes/86482587" target="_blank" rel="noopener noreferrer">Strava ↗</a></nav>
        <a href="#top" className="back-top" aria-label="Back to top">↑</a>
      </footer>
    </div>
  );
}
