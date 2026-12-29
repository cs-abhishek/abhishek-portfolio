# Abhishek Kumar — Editorial Engineering Portfolio

Multi-page, light-mode editorial Bento portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and **Mermaid v13**.

> **Live Production:** [abhishek-portfolio-five-lac.vercel.app](https://abhishek-portfolio-five-lac.vercel.app)  
> **GitHub Repository:** [github.com/cs-abhishek/abhishek-portfolio](https://github.com/cs-abhishek/abhishek-portfolio)

## Light Editorial Design System

- **Canvas:** `#F7F7F5` (soft warm studio paper)
- **Cards:** `#FFFFFF` with `1px solid #E9E9E6` hairline border, `rounded-[24px]`, and ultra-soft shadow
- **Ink:** `#111111` primary, `#9A9AA0` muted headline connectors, `#4B5563` body, `#71717A` metadata
- **Signature Accent:** `#F26419` (warm editorial orange, used sparingly)
- **Availability Dot:** `#16A34A` (`Open to 2027 roles`)
- **Typography:** `Plus Jakarta Sans` (display & UI) + `JetBrains Mono` (`11px–12px`, `tabular-nums`)

## Multi-Page Routes (7 Routes, 19 Pre-rendered Pages)

| Route | Purpose |
| --- | --- |
| `/` | Editorial Bento Hub — inline portrait hero, 6 Bento cards (Experience, Featured Work, On Repeat, Bookshelf, Greater Noida Map, interactive `How I Engineer` 5-step card), and Selected Work teaser row |
| `/work` | Full Selected Work Archive (all 8 projects framed inside neutral `#F0F0ED` mats) with `?lens=` filtering + `Copy tailored link` |
| `/work/[slug]` | Dedicated pre-rendered case study pages for all 8 projects with verified links bar, 4-column hairline metadata table, Problem/Architecture/Highlights/What I Learned, **light-mode Mermaid v13 diagram**, and Previous/Next navigation |
| `/experience` | Full-width timeline (`Cortexa Private Limited`, `Devs Lane`), Education, Skills Index, and `How I Engineer` workflow |
| `/research` | IEEE-formatted manuscripts, ARC Prize 2026 capstone, achievements, certifications, and verified metrics |
| `/about` | Grounded bio (Bettiah, Bihar → Greater Noida), cleanly cropped portrait, Canon EOS 1300D RAW lunar photography slots, visual design, reading, and music |
| `/contact` | Direct copy cards (email/phone), GitHub/LinkedIn, working contact form (`NEXT_PUBLIC_FORMSPREE_ENDPOINT` + `mailto:` fallback), and Resume preview/download card |

## Resume-Ready Tailored Links (`?lens=`)

Paste the link that matches each application directly onto your resume header:

- **All Disciplines:** `https://abhishek-portfolio-five-lac.vercel.app/` (or `/work`)
- **Full-Stack / SDE:** `https://abhishek-portfolio-five-lac.vercel.app/work?lens=fullstack`
- **Cloud / DevOps / Infra:** `https://abhishek-portfolio-five-lac.vercel.app/work?lens=cloud`
- **Systems / C++ / Core CS:** `https://abhishek-portfolio-five-lac.vercel.app/work?lens=systems`
- **AI / ML / Research:** `https://abhishek-portfolio-five-lac.vercel.app/work?lens=ai`

`/?lens=<track>` also dynamically updates the home hero headline and featured teaser order.

## Single Source of Truth & Drop-In Assets

Edit all personal data, projects, experience, education, skills, research, and links in [`src/data/portfolio.ts`](src/data/portfolio.ts).

Server-side existence checks in [`src/lib/assets.ts`](src/lib/assets.ts) avoid 404 console errors until optional files are added:

| Asset | Exact Path |
| --- | --- |
| Portrait | `public/images/portrait.png` *(currently integrated & cropped)* |
| Resume PDF | `public/resume/Abhishek_Kumar_Resume.pdf` |
| Lunar photo 1 | `public/images/photo-lunar-1.jpg` |
| Lunar photo 2 | `public/images/photo-lunar-2.jpg` |
| Lunar photo 3 | `public/images/photo-lunar-3.jpg` |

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

## Optional Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Direct Formspree endpoint for `/contact` (defaults to clean `mailto:` fallback) |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL for OpenGraph metadata |
