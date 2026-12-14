# Homelab project audit — October 6, 2026

Read-only Rackmind inspection. No guests were started, stopped, or changed.
This records deployment evidence, not application-level end-to-end health.

## Project FADE / San Antonio

- RackMind: frontend and staging frontend services active; separate knowledge/RAG server active. Dedicated CI and staging runners active.
- Brain: gateway and sync services active; database container running; Ollama service active. RAG, agent, TTS, email, monitor, and Qdrant containers were stopped. The portfolio describes the hosted components without claiming every Brain feature is presently online.
- FADE: main application, tournament, and paper-canary Docker containers running and marked healthy. Simulator container running but marked **unhealthy**. Claude bridge and isolated agent/Discord relay services active. No trading operation was performed.
- Forge: PM2 reports forge-runner online. Scheduler and RackMind dispatch services active.
- Undervid: dedicated GitHub Actions runner active. This verifies CI hosting, not hosting the macOS desktop app itself.
- AutoReel: dedicated CI runner active. Application container has PostgreSQL running but no application process appeared in the inspected process list. Included only as a CI workload.
- Personal blog: Next.js blog service active.
- BLS vs Stocks: Streamlit service active.
- Finintel: container running, but no app process appeared in the inspected process list. Excluded from running-project copy.
- Other stopped experiments (including AdForge, Tourlux, Ledgr, Musica) excluded from the current deployment section.
- Third-party media and monitoring infrastructure is not presented as original portfolio projects.

## Project ATLAS / Austin

- Portfolio: Next.js service and its Cloudflare tunnel active.
- Research worker: bounded read-only web research service active.
- Home Assistant and a browser VM are running. Supporting infrastructure, not presented as original authored products.

## Company lab

Rackmind's Proxmox API connection works and reports two running VMs and one
running Linux container. SSH rejects the configured authentication. VM names
alone do not establish the applications deployed inside them, so no company
applications were added to the public project map. No credentials or network
settings were changed to obtain access.

## Public presentation

Only curated project names, roles, and city/lab display names are included.
Private addresses, guest IDs, admin URLs, and credentials are omitted from the
public data. The page is explicitly labeled as an October 6 deployment snapshot.
