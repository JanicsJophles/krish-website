// Condensed from notes/resume-2026-12-14.tex (not committed). Keep claims in step with the resume.
export const contact = {
  email: 'krishv@utexas.edu',
  linkedin: 'https://www.linkedin.com/in/krishvijayvergia',
  github: 'https://github.com/JanicsJophles',
};

export type Role = { company: string; role: string; date: string; url?: string; summary: string };
export type Project = { name: string; url: string; linkLabel: string | null; summary: string };

/** Newest first. */
export const work: Role[] = [
  {
    company: 'Quacito', role: 'Software Engineer', date: 'May 2026–Present',
    summary: 'Sole engineer on DreamPulse, an employee engagement platform managing 2,300+ employee records for national pest-control brands. Also built DREAM Door-to-Door, an offline-first field-sales app that syncs queued sales over unreliable cellular networks.',
  },
  {
    company: 'RackMind', role: 'Founder and sole engineer', date: 'Mar 2026–Present', url: 'https://rackmind.ai',
    summary: 'A natural-language agent for Proxmox infrastructure, built across six repositories: a CLI, a 27-tool MCP server, Electron and SwiftUI apps, a Fastify backend and a Next.js site. It reached about 2,900 npm installs organically.',
  },
  {
    company: 'Saronic Technologies', role: 'Software Engineer, contract via TX Convergent', date: 'Sep 2026–Dec 2026',
    summary: 'Built a headless NVIDIA Isaac Sim simulator for testing Saronic’s autonomous surface vessels, built for the U.S. Navy. Designed its lockstep, Gym-style Python interface with deterministic 200 Hz physics and a 20 ms closed control loop.',
  },
  {
    company: 'Repackify', role: 'Full-Stack Software Engineer via TX Convergent', date: 'Jan 2026–May 2026',
    summary: 'Shipped production features for a B2B packaging marketplace, including AI product grading and a RAG support agent, on a 110+ table real-time database with Stripe Connect.',
  },
  {
    company: 'AltHQ', role: 'Mobile Software Engineer Intern', date: 'May 2024–Aug 2024',
    summary: 'Independently shipped an iOS and Android MVP to the App Store in under three months, at feature parity with the existing web platform.',
  },
];

export const projects: Project[] = [
  {
    name: 'Atlas', url: 'https://atlas.rackmind.ai', linkLabel: 'atlas.rackmind.ai',
    summary: 'A self-hosted AI operating system for running startups. One assistant across web, CLI, iOS, macOS, Chrome and TV reads a team’s chats, email, meetings, code and docs into a knowledge graph, answers with citations, and hands work to coding agents that open reviewed pull requests.',
  },
  {
    name: 'Undervid', url: 'https://undervid.rackmind.ai', linkLabel: 'undervid.rackmind.ai',
    summary: 'A macOS app that links spoken product feedback to timestamped screen captures and gives Claude Code the cited screenshots through a local MCP server. It includes a botless Zoom ingestion relay with encryption and tenant isolation.',
  },
  {
    name: 'FADE', url: '', linkLabel: null,
    summary: 'A futures research and paper-trading platform that evaluates 286 strategy configurations across 11 families over 2.7M historical bars, with reproducible trade ledgers. Simulated execution latency and commission reconciliation keep results from counting impossible fills or hiding fees.',
  },
  {
    name: 'SwiftPlay', url: 'https://github.com/JanicsJophles/swiftplay', linkLabel: 'GitHub',
    summary: 'Open-source, Playwright-style automation for native macOS apps.',
  },
];
