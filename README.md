# younis.website — Portfolio

Next.js 16 (static export) + Motion + Lenis + Tailwind v4.

## Run
npm install
npm run dev      # http://localhost:3000
npm run build    # outputs static site to /out

## Edit content
All projects, skills and links live in `lib/data.ts`.

## Deploy (GitHub Pages)
1. Push to `main`.
2. Repo → Settings → Pages → Source: **GitHub Actions**.
The workflow in `.github/workflows/deploy.yml` builds and publishes `out/`. `public/CNAME` keeps younis.website.
