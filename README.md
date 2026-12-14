This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# krish-website

## Atlas hosting

Local checkout: `~/development/krish-website`.
The production service runs on the Austin Proxmox node `atlas`, LXC **103**
(`krish-website`), under `/opt/krish-website`. Rackmind reaches Atlas through
Tailscale at `100.80.206.111`; its LAN address is `192.168.8.10`.

`deploy/krish-website.service` runs the Next.js standalone build as the
unprivileged `portfolio` user, listening only on `127.0.0.1:3000` inside the
container. The service and container start on boot.

Build with Node.js 20.19+ or 22.12+:

```sh
npm ci --ignore-scripts
npm run build
cp -a public .next/standalone/
cp -a .next/static .next/standalone/.next/
mkdir -p .next/standalone/.next/cache
chown -R portfolio:portfolio .next/standalone/.next/cache
systemctl restart krish-website
```

Run these commands inside CT 103 from `/opt/krish-website`. Use
`rackmind --server atlas exec 'pct exec 103 -- ...'` for remote administration.
Build before restarting; retain the previous standalone directory for rollback.
The runtime environment belongs in root-readable `/etc/krish-website.env`;
`NEXT_PUBLIC_API_BASE_URL` must also be supplied at build time.
Never commit environment values or tunnel credentials.

As of October 5, 2026, the service has passed its Linux production build and
HTTP checks for `/`, `/experiences`, `/projects`, `/contact`, and `/wordle`.
Cloudflare tunnel `atlas-portfolio` (`8874c60d-90a5-4b16-88a3-9411873013c6`)
connects both `krishanator.com` and `www.krishanator.com` to that service.
The production API settings were migrated from Netlify; Last.fm returns HTTP 200.
The tunnel service uses a systemd credential from
`/etc/cloudflared/portfolio.token` and exposes only the website.

Before cutover, both `krishanator.com` and `www.krishanator.com` have two
DNS-only A records: `13.52.188.95` and `52.52.192.191` (TTL Auto).
These old targets are preserved as `netlify-rollback.krishanator.com` and
`netlify-www-rollback.krishanator.com`. The public portfolio names now use proxied
CNAME records pointing to the tunnel. Keep the Netlify project for rollback.
Other DNS records remain unchanged.

Existing limitations: the contact API only logs submissions and does not send
email; the YouTube conversion page depends on a separate Python service.
Remaining dependency audit findings include build tooling and Next.js's bundled
PostCSS; compatible fixes were applied without a major framework/CSS migration.

## Portfolio preview: homelab map and listening

The interactive map is a schematic, not a live network monitor. City scenes are
procedural geometry in `src/lib/homelab-scene.ts`; only curated host names and
service descriptions are sent to the client. Photos are references for the
geometry, not bundled public assets. `HomelabMap` provides city focus, pointer
rotation, keyboard-accessible rotation buttons, voxel/ASCII rendering, and pause.
Reduced motion starts the map paused; offscreen rendering is suspended.

`/api/lastfm` reads `LASTFM_API_KEY` only on the server and returns the public
listening activity for `krishanator`. Local credentials belong in the ignored
`.env.local`. See the [Last.fm recent-tracks API](https://www.last.fm/api/show/user.getRecentTracks).
The widget distinguishes currently playing, last played, empty, and unavailable
states. It refreshes every 30 seconds while the page is visible.

Check behavior with `node --test tests/portfolio.test.cjs` and `npm run build`.
For a local standalone preview after copying static/public files as above:

```sh
PORT=3100 HOSTNAME=127.0.0.1 node --env-file=.env.local .next/standalone/server.js
```

The current portfolio redesign was deployed to Atlas on October 6, 2026.
Active release: `/opt/krish-website-release-20261006`, linked from
`/opt/krish-website`. Previous deployment retained at
`/opt/krish-website-backup-20261006` for rollback. Linux build and all eight
tests passed; public HTTPS, JavaScript assets, Last.fm, www redirect, and
inline project redirect were verified after cutover.

The hero globe shows **three existing homelabs** (San Antonio ×2, Austin ×1)
and seven planned cities: **San Francisco, NYC, Seattle, Bombay, New Delhi,
Zurich, and Valencia**, per the owner's October 2026 update. Green pulses
indicate existing locations, not live health checks. Yellow dots and dashed
great-circle links indicate plans. Austin is the visual hub for the shared-network
concept; these arcs do not claim active connections. All markers are city-level.
Add future locations to `src/lib/globe.ts` with explicit existing/planned status.
The local 1-degree land mask in `src/lib/earth-land.json` was rasterized from
[Natural Earth 110m geography](https://github.com/datasets/geo-boundaries-world-110m)
(public domain). It is bundled locally; no map provider, token, or runtime map
request is needed. The globe supports city focus, drag, rotation buttons, reset,
pause, reduced motion, and offscreen suspension.
