# Amal Byju — Portfolio 2026

Next.js 15 · React 19 · Tailwind CSS v4 · Three.js (React Three Fiber) · Framer Motion · Lenis

## Run locally
```
npm install
npm run dev        # http://localhost:3000
```

## Build (static site in /out)
```
npm run build
npm start          # serves /out
```

## Edit content
All text, projects, skills, services and experience live in **`src/data/site.ts`**.

- CV download: `public/Amal_Byju_Resume.pdf`
- Profile photo: add `public/profile.jpg` and swap the "AB" block in `src/app/about/page.tsx` for an `<img>`.
- 3D scenes: `src/components/Scene3D.tsx` (variants: hero, orb, globe, cubes)

## Pages
`/` home · `/about` · `/work` + `/work/[slug]` case studies · `/studio` design, content & video · `/services` · `/experience` · `/contact`

## Deploy to GitHub Pages
Push to a GitHub repo, enable **Settings → Pages → Source: GitHub Actions**.
`.github/workflows/deploy.yml` builds with the repo name as base path (e.g. `/portfolio`).
