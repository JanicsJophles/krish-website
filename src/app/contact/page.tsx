import Link from 'next/link';
import { contact } from '@/lib/portfolio-content';

export default function Contact() {
  return (
    <main className="archive-page">
      <Link href="/" className="archive-back">← Back home</Link>
      <header className="archive-heading">
        <h1>Let’s talk.</h1>
        <p>Have an idea, a question, or something interesting to build?</p>
      </header>
      <div className="contact-links">
        <a href={`mailto:${contact.email}`}>{contact.email} ↗</a>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </main>
  );
}
