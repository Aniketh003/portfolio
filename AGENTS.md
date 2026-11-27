# Portfolio Engineering & Content Guide

Personal editorial portfolio for **Dathrao Busavaly (Aniketh)** — Software Engineer at [CDK Global](https://cdkglobal.com), Hyderabad, India.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **next-themes**, **Lenis**, and **Lucide React**.

---

## Quick File Map (Where to Edit What)

| Content / Feature | File(s) |
| :--- | :--- |
| Name, bio metadata, socials, email, resume link | `config/site.ts` |
| Resume PDF file | `public/resume.pdf` |
| Projects & case studies | `data/projects.json`, `lib/projects.ts` |
| Project architecture SVG diagrams | `components/ProjectDiagram.tsx` |
| Project interactive image gallery & lightbox | `components/ProjectGallery.tsx` |
| Project cover schematics & gallery screenshots | `public/images/projects/`, `public/images/projects/<slug>/` |
| Work experience & multiple roles per company | `data/experience.ts`, `components/ExperienceTimeline.tsx` |
| Tech stack chips & SVG icons | `data/skills.ts`, `components/TechIcon.tsx`, `components/SkillGroup.tsx` |
| "Life outside the terminal" interests | `data/interests.ts`, `components/InterestVignette.tsx` |
| Hero copy & homepage sections | `app/page.tsx` |
| Hero Polaroid artwork | `components/PolaroidCard.tsx`, `components/FieldNotesArtwork.tsx` |
| About page story | `app/about/page.tsx` |
| Custom cursor & circular theme reveal | `components/CustomCursor.tsx`, `components/ThemeToggle.tsx`, `app/globals.css` |
| Floating scroll-to-top bubble | `components/ScrollToTop.tsx` |

---

## Design System & Non-Negotiable Rules

### Color Tokens (`app/globals.css`)
Always use CSS variables instead of hardcoded theme colors:
- **Dark (default `.dark`)**: `--bg: #141210`, `--surface: #1E1B18`, `--surface-hover: #25211D`, `--text-primary: #E8E2D6`, `--text-secondary: #9C9589`, `--text-tertiary: #767066`, `--border: #2A2622`, `--accent: #7C92E8`, `--cursor-ink: #141210`
- **Light (`:root`)**: `--bg: #F4EFE4`, `--surface: #F9F5EC`, `--surface-hover: #ECE5D7`, `--text-primary: #1C1A17`, `--text-secondary: #6E685F`, `--text-tertiary: #8B847A`, `--border: #DFD7C6`, `--accent: #4F6BED`, `--cursor-ink: #FAF8F4`

### Typography
- Display / Headings: `font-serif` (`Newsreader`)
- Body copy: `font-sans` (`Inter`)
- Navigation / Metadata / Labels: `font-mono` (`IBM Plex Mono`, uppercase with wide tracking)

### Layout & Alignment
- Standard outer container across every page, `Navbar`, and `Footer`:
  `mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-8`
- Long-form pages (`/about` and `/projects/[slug]`) use a full-width two-column section grid separated by horizontal hairlines:
  `grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12`
- Hero Polaroid card is desktop-only (`hidden lg:flex lg:justify-end`).

### Editorial Guardrails
1. **No emojis** anywhere in UI chrome, headings, or copy.
2. **No skill percentage bars**, oversized gradients, neon glows, or generic card grids.
3. **Factual accuracy only**: Inspect source repositories before writing project case studies; never invent employment dates, metrics, or fabricated screenshots. Mark unlinked integrations honestly (e.g., `"pre-wired"`).
4. **Server Components by default**: Only add `"use client"` when browser APIs, state, or event listeners require it (`CustomCursor`, `ThemeToggle`, `Navbar`, `SmoothScrollProvider`, `ScrollToTop`, `ProjectGallery`).
5. **Custom Cursor Attributes**:
   - `data-cursor="view"` → `VIEW ↗` (project rows, cards, showcase visuals, gallery thumbnails — not the Hero Polaroid).
   - `data-cursor-label="TEXT"` → custom label (e.g., `"DOWNLOAD"`, `"SEND"`, `"THEME"`, `"TOP ↑"`, `"OPEN ↗"`, `"ZOOM"`, `"PREV"`, `"NEXT"`, `"CLOSE"`).
6. **Respect `prefers-reduced-motion`**: Keep animations subtle and disable motion/smooth-scroll/circular-reveal when reduced motion is enabled.

---

## Workspace Skills (`.agents/skills/`)

Activate the matching skill before performing common updates:

| Skill | When to Use |
| :--- | :--- |
| `add-project` | Adding or updating a project in `data/projects.json`, cover schematics, or `/projects/[slug]` |
| `add-experience` | Adding a company, promotion, or internship role in `data/experience.ts` |
| `update-skills-and-profile` | Adding tech chips + SVG icons, refreshing `public/resume.pdf`, or updating Hero/About/Contact |
| `deploy-portfolio` | Running final checks, pushing to GitHub (`Aniketh003/portfolio`), and verifying Vercel production |

---

## Verification Checklist (Run After Every Edit)

```bash
npx tsc --noEmit && npm run lint && npm run build
```

All three commands must exit `0` with zero TypeScript or ESLint errors before committing or deploying.
