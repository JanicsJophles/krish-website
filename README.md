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
The runtime environment, if any, belongs in root-readable `/etc/krish-website.env`.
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

Remaining dependency audit findings include build tooling and Next.js's bundled
PostCSS; compatible fixes were applied without a major framework/CSS migration.

## Simplified portfolio (December 2026)

The site is one page: hero with the spinning ASCII globe, Work, Projects, and a
footer with GitHub, LinkedIn and email. Copy lives in `src/lib/portfolio-content.ts`
and is condensed from the December 2026 resume. The globe (`src/components/AsciiGlobe.tsx`,
`src/lib/globe.ts`, land mask `src/lib/earth-land.json` rasterized from
[Natural Earth 110m](https://github.com/datasets/geo-boundaries-world-110m), public
domain) rotates on its own, pauses offscreen, and draws a single still frame
under `prefers-reduced-motion`.

The homelab map, Last.fm widget, and the experiences, projects, contact, wordle
and youtube-mp3 pages were removed, with their API routes and the Python service.
The old page URLs redirect to `/` (see `next.config.js`). `LASTFM_API_KEY` and
`NEXT_PUBLIC_API_BASE_URL` are no longer read.

Check with `npm test`, `npm run lint` and `npm run build`.
For a local standalone preview after copying static/public files as above:

```sh
PORT=3100 HOSTNAME=127.0.0.1 node .next/standalone/server.js
```
