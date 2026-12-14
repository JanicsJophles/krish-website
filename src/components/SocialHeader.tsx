import Link from 'next/link';
import { contact } from '@/lib/portfolio-content';

export function SocialHeader() {
  return (
    <header className="portfolio-header">
      <Link href="/" className="wordmark" aria-label="Krish Vijayvergia home">kv<span aria-hidden="true">_</span></Link>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#projects">Projects</a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}
