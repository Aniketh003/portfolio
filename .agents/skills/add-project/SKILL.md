---
name: add-project
description: >-
  Add or update a portfolio project and its static case-study page. Use when the
  user wants to add a new project, showcase a GitHub repository, update
  data/projects.json, or add a project architecture diagram.
---

# Add or Update a Portfolio Project

Follow this workflow whenever adding a new project to the portfolio or updating an existing case study.

## Steps

### 1. Inspect the Actual Source Repository First
Never fabricate technical details, frameworks, or screenshots. Before writing the case study:
- Check the repo structure, `README.md`, `package.json` / `Package.swift`, and core source files (`gh api` or local clone).
- Distinguish `"implemented"` features from `"pre-wired"` or `"planned"` ones.
- Only list screenshots in `gallery` if real screenshot files exist under `public/images/projects/<slug>/`. Otherwise leave `"gallery": []` and create a clean schematic SVG cover.

### 2. Add Cover Artwork, Optional Inline Diagram, and Image Gallery
1. Create a `1600×900` dark editorial SVG schematic at `public/images/projects/<slug>-cover.svg` (matching the warm `#141210` / `#1E1B18` / `#7C92E8` palette of existing covers).
2. *(Optional)* Add a theme-aware inline SVG architecture diagram case for `slug === "<slug>"` in `components/ProjectDiagram.tsx` using CSS variables (`var(--bg)`, `var(--surface)`, `var(--border)`, `var(--accent)`, `var(--text-primary)`, `var(--text-secondary)`).
3. *(Recommended when a live UI or real device captures exist)* Add real screenshots (e.g., `16:9` desktop captures at `1440×810` or native portrait mobile screenshots, numbered `01-*.png`/`.jpeg`, `02-*`, etc.) under `public/images/projects/<slug>/` and list them in `gallery` in `data/projects.json`.
   - Every project detail page (`/projects/[slug]`) renders `components/ProjectGallery.tsx` (featured stage with `object-contain` supporting both landscape and portrait captures without cropping, thumbnail strip, prev/next controls, and keyboard-accessible fullscreen lightbox) automatically whenever `gallery` has one or more entries.
   - Each gallery entry requires non-empty `src`, `alt`, and `caption` strings (validated at build time by `lib/projects.ts`).
   - Never fabricate screenshots; if no real UI/device captures exist yet, leave `"gallery": []`.

### 3. Add the Entry to `data/projects.json`
`lib/projects.ts` validates every entry in `data/projects.json` at build time (`validateProjects()`). Ensure all required fields are present and the `slug` is unique and lowercase-hyphenated.

Template:

```json
{
  "slug": "my-project",
  "title": "My Project",
  "tagline": "One-sentence editorial hook describing what it is.",
  "summary": "Concise two-line overview used on homepage rows and archive cards.",
  "date": "2026",
  "featured": true,
  "tags": ["Next.js", "TypeScript", "PostgreSQL"],
  "githubUrl": "https://github.com/Aniketh003/my-project",
  "liveUrl": null,
  "coverImage": "/images/projects/my-project-cover.svg",
  "coverCaption": "System schematic: describe what the diagram shows honestly.",
  "gallery": [
    {
      "src": "/images/projects/my-project/01-overview.png",
      "alt": "Descriptive alt text for the screenshot",
      "caption": "Concise editorial caption explaining what this screen demonstrates."
    }
  ],
  "overview": "Why this project exists and what it does.",
  "problem": "The concrete engineering or UX problem that motivated building it.",
  "features": [
    {
      "title": "Feature Name",
      "description": "Factual description grounded in the codebase.",
      "status": "implemented"
    }
  ],
  "architecture": {
    "summary": "High-level summary of how components/services fit together.",
    "layers": [
      {
        "name": "Layer Name (path/)",
        "detail": "What this layer owns and how data flows."
      }
    ]
  },
  "technicalDecisions": [
    {
      "decision": "Choice made",
      "rationale": "Why this approach was selected",
      "tradeoff": "Downside or constraint accepted"
    }
  ],
  "highlights": [
    "Key technical highlight verified from code."
  ],
  "learnings": "Honest reflection on what building the system taught you."
}
```

- Set `"featured": true` only if the project should appear in the homepage **Selected Projects** list; all projects automatically appear on `/projects`, `/projects/<slug>`, and `/sitemap.xml`.

### 4. Verify Static Generation & Build
Run:

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Confirm the build output prints `● /projects/<slug>` under `Route (app)` and exits `0`.
