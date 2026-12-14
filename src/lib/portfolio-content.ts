// Professional details supplied in myresumekrish.pdf, October 2026.
export const contact = {
  email: 'krishv@utexas.edu',
  linkedin: 'https://www.linkedin.com/in/krishvijayvergia',
  github: 'https://github.com/JanicsJophles',
};

export const projects = [
  {
    slug: 'rackmind', title: 'RackMind', glyph: '>_', medium: 'AI / Infrastructure',
    description: 'Your infrastructure, in plain English. An AI agent for managing Proxmox.',
    technologies: ['TypeScript', 'MCP', 'Electron', 'SwiftUI', 'Fastify', 'Next.js'],
    url: 'https://rackmind.ai',
    points: [
      'Founded and built the product across six repositories: a CLI, a 27-tool MCP server, Electron and native SwiftUI apps, a Fastify backend, and a Next.js site. Reached approximately 2,900 npm installs without paid marketing.',
      'Built a Claude tool-use agent with validated inputs, confirmation gates for destructive actions, cancellable streaming, and secret redaction across the Proxmox API and SSH.',
      'Added host-aware retrieval and 35 fixture-tested infrastructure skills with failure-mode playbooks. Automated an unattended Windows Server 2025 deployment through the Proxmox API for a company moving its .NET hosting in-house.',
    ],
  },
  {
    slug: 'undervid', title: 'Undervid', glyph: '[↗]', medium: 'macOS / Developer tools',
    description: 'Connect what someone said to exactly what was on their screen.',
    technologies: ['Swift', 'ScreenCaptureKit', 'TypeScript', 'Node.js', 'MCP'],
    url: 'https://undervid.rackmind.ai',
    points: [
      'Built a macOS app that maps spoken product feedback to its screen context, capturing timestamped, full-resolution frames with content hashes.',
      'Exposed cited screenshots to Claude Code through a local MCP server, so coding agents can work from the visual context behind feedback.',
      'Built a botless Zoom ingestion relay with AES-256-GCM encryption at rest, OAuth 2.0 with PKCE device credentials, tenant isolation, and recovery for orphaned meetings.',
    ],
  },
  {
    slug: 'brain', title: 'Brain', glyph: '(*)', medium: 'iOS / Self-hosted AI',
    description: 'A personal AI assistant that lives on my own infrastructure.',
    technologies: ['Swift', 'SwiftUI', 'PostgreSQL', 'Qdrant', 'Fastify', 'Ollama'],
    url: null,
    points: [
      'Built an offline-first iOS client with a self-hosted backend distributed across seven Proxmox containers on a private Tailscale network.',
      'Implemented a retrieval pipeline that answers questions from personal documents with citations.',
      'Integrated GitHub and personal services so requests from the iOS app can dispatch coding agents, modify repositories, open pull requests, and report results back.',
    ],
  },
  {
    slug: 'swiftplay', title: 'SwiftPlay', glyph: '{⌘}', medium: 'Swift / Automation',
    description: 'Playwright-style automation for native macOS apps.',
    technologies: ['Swift', 'Accessibility API', 'CGEvent', 'Homebrew', 'MCP'],
    url: 'https://github.com/JanicsJophles/swiftplay',
    points: [
      'Built an open-source automation framework for native macOS apps using the Accessibility API.',
      'Supports headless execution on a private virtual display and MCP-based control by AI agents, without an Xcode dependency.',
    ],
  },
  {
    slug: 'fade', title: 'FADE', glyph: '/\\/', medium: 'Research / Paper trading',
    description: 'Futures research built around execution assumptions that hold up.',
    technologies: ['TypeScript', 'Next.js', 'Swift', 'Python', 'Interactive Brokers API'],
    url: null,
    points: [
      'Built a futures research and paper-trading platform evaluating 286 strategy configurations across 11 families, with historical replay over 2.7 million bars and reproducible trade ledgers.',
      'Engineered broker execution with recovery gates, partial-fill accounting, and commission reconciliation that tracks unresolved fees explicitly.',
      'Found that four months of strong backtests depended on an unobtainable midpoint fill. Reworked validation around held-out event segments and simulated ten-second execution latency to reject impossible fill assumptions.',
    ],
  },
];

export const experiences = [
  {
    title: 'Quacito LLC', role: 'Software Engineer', date: 'May 2026 – Present', location: 'Remote',
    summary: 'Employee engagement and offline-first field sales.',
    points: [
      'Sole engineer on DreamPulse, an employee engagement platform managing 2,300+ employee records for national pest-control brands, including HomeTeam Pest Defense and Fox Pest.',
      'Built a pipeline that scores employee check-ins for sentiment and flight risk, escalates alerts through leadership, and reconciles delivery events to prevent duplicate notifications.',
      'Built DREAM Door-to-Door, an offline-first field-sales app designed to close sales in 60–90 seconds on unreliable cellular connections. A durable outbox and idempotent replay safely synchronize queued transactions.',
    ],
  },
  {
    title: 'RackMind', role: 'Founder & Sole Engineer', date: 'Jan 2025 – Present', location: 'Remote',
    summary: 'Natural-language infrastructure management, from CLI to native apps.',
    points: projects[0].points,
  },
  {
    title: 'Repackify', role: 'Full-Stack Software Engineer · TX Convergent', date: 'Jan 2026 – May 2026', location: 'Austin, TX',
    summary: 'Production software for a B2B packaging marketplace.',
    points: ['Shipped AI product grading and a retrieval-augmented support agent across a 110+ table real-time database with Stripe Connect payments.'],
  },
  {
    title: 'AltHQ', role: 'Mobile Software Engineer Intern', date: 'May 2024 – Aug 2024', location: 'Remote',
    summary: 'From zero to a shipped mobile MVP in under three months.',
    points: ['Solo-shipped the iOS and Android MVP from zero to the App Store in under three months, reaching full feature parity with the existing web platform.'],
  },
];
