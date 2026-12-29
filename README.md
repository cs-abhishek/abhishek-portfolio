# Abhishek Kumar — Developer Portfolio (`AK // DEV`)

Futuristic, glassmorphic personal developer portfolio engineered for **Abhishek Kumar** (B.Tech CSE, Galgotias University, 2023–2027) as the primary resume link across Full-Stack, Backend, Systems/C++, Cloud/DevOps/Infra, Cybersecurity, and AI/ML applications.

> **Live Production:** [abhishek-portfolio-five-lac.vercel.app](https://abhishek-portfolio-five-lac.vercel.app)  
> **GitHub Repository:** [github.com/cs-abhishek/abhishek-portfolio](https://github.com/cs-abhishek/abhishek-portfolio)

## Highlights

- **Obsidian Glassmorphic Design System** — Animated aurora mesh, procedural perspective/dot grid, subtle film grain, pointer-reactive spotlight border illumination, and `Space Grotesk` / `Inter` / `JetBrains Mono` (`tabular-nums`) typography.
- **Interactive 3D Holographic Constellation Orb** — Lightweight 60fps Canvas2D Fibonacci sphere lattice with orbiting cyan/indigo/emerald satellites, pointer tilt parallax, DPR scaling, and `prefers-reduced-motion` static fallback.
- **Dynamic Recruiter Lens (`?lens=`)** — Share role-tailored links directly on resumes:
  - Default (All Disciplines): `https://abhishek-portfolio-five-lac.vercel.app/`
  - Full-Stack / SDE: `https://abhishek-portfolio-five-lac.vercel.app/?lens=fullstack`
  - Cloud / DevOps / Infra: `https://abhishek-portfolio-five-lac.vercel.app/?lens=cloud`
  - Systems / C++ / Core CS: `https://abhishek-portfolio-five-lac.vercel.app/?lens=systems`
  - AI / ML / Research: `https://abhishek-portfolio-five-lac.vercel.app/?lens=ai`
- **Command Palette (`Ctrl+K` / `Cmd+K`)** — Raycast-style quick launcher to jump to sections, switch role lens, open project case studies, copy contact info, open GitHub/LinkedIn, or preview the resume.
- **Flagship Case Study Drawer** — Full-height frosted-glass drawer featuring problem/solution breakdowns, verified metrics, stack tags, live links, and **dark-mode Mermaid architecture diagrams**.
- **Zero-404 Asset Slots** — Server-side existence checks cleanly render tasteful fallbacks until your personal portrait, resume PDF, and RAW lunar exports are dropped in.
- **Live GitHub Telemetry** — Fetches `https://api.github.com/users/cs-abhishek` with graceful static fallback.
- **Dynamic OpenGraph Image** — Auto-generated `1200×630` preview at `/opengraph-image` for LinkedIn and WhatsApp shares.

## Single Source of Truth

Edit all personal info, metrics, projects, experience, skills, research, education, and links inside:

```
src/data/portfolio.ts
```

## Optional Asset Replacement Paths

Drop your files into the exact paths below — the site detects them automatically on build/request with zero code changes:

| Asset | Exact Path | Notes |
| --- | --- | --- |
| Portrait photo | `public/images/portrait.jpg` | Replaces the rotating holographic `AK` monogram fallback |
| Resume PDF | `public/resume/Abhishek_Kumar_Resume.pdf` | Enables live PDF preview & download inside the Resume Modal |
| Lunar photo 1 | `public/images/photo-lunar-1.jpg` | Canon EOS 1300D Lightroom export slot 1 |
| Lunar photo 2 | `public/images/photo-lunar-2.jpg` | Canon EOS 1300D Lightroom export slot 2 |
| Lunar photo 3 | `public/images/photo-lunar-3.jpg` | Canon EOS 1300D Lightroom export slot 3 |

## Optional Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Optional Formspree endpoint for direct contact form submission (defaults to clean `mailto:` fallback) |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL for OpenGraph metadata |

## Local Development

```bash
npm install
npm run dev
```

Verify types and production build:

```bash
npx tsc --noEmit
npm run build
```

## Tech Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React · Mermaid v13 · Canvas2D
