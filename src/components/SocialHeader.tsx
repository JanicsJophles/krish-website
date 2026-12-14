import Link from 'next/link';

export function SocialHeader() {
  return (
    <header className="portfolio-header">
      <Link href="/" className="wordmark" aria-label="Krish Vijayvergia home">kv<span aria-hidden="true">_</span></Link>
      <nav aria-label="Main navigation">
        <a href="#homelab">Homelab</a>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="https://github.com/JanicsJophles" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}
