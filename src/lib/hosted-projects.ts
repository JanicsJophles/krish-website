// Curated from a read-only Rackmind audit on 2026-10-06.
// This is a deployment snapshot, not a health monitor. No private endpoints belong here.
export const hostedProjects = [
  { name: 'RackMind', city: 'san-antonio', role: 'Product + knowledge backend', description: 'The website and retrieval backend run here, alongside dedicated build infrastructure.', url: 'https://rackmind.ai', project: 'rackmind' },
  { name: 'Brain', city: 'san-antonio', role: 'Personal AI infrastructure', description: 'Gateway, sync, database, and local inference services give the iOS app a self-hosted backbone.', project: 'brain' },
  { name: 'FADE', city: 'san-antonio', role: 'Research + paper trading', description: 'Research services, strategy tournaments, and a paper-trading canary run alongside isolated agent tooling.', project: 'fade' },
  { name: 'Forge', city: 'san-antonio', role: 'Coding-agent automation', description: 'A runner and scheduler for background coding tasks, with a dispatch service for RackMind work.', project: null },
  { name: 'Build runners', city: 'san-antonio', role: 'CI for the things I ship', description: 'Dedicated GitHub Actions runners support Undervid, RackMind, and AutoReel builds.', url: 'https://undervid.rackmind.ai', project: 'undervid' },
  { name: 'Personal blog', url: 'https://blog.krishanator.com', city: 'san-antonio', role: 'Self-hosted publishing', description: 'A separate Next.js deployment for my writing, running beside the tools I write about.', project: null },
  { name: 'BLS vs Stocks', city: 'san-antonio', role: 'Data exploration', description: 'A hosted Streamlit application for exploring BLS and stock data.', project: null },
  { name: 'This portfolio', city: 'austin', role: 'The page you’re on', description: 'A dedicated Next.js deployment on Project ATLAS, served from the Austin lab.', project: null },
  { name: 'ATLAS research worker', city: 'austin', role: 'Research automation', description: 'A separate worker runs bounded, read-only web research tasks.', project: null },
] as const;
