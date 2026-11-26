---
name: update-skills-and-profile
description: >-
  Update tech stack chips and icons, refresh the resume PDF from Google Drive,
  or edit Hero, About, social links, and personal interests. Use when adding
  technologies, updating the resume, or modifying personal info.
---

# Update Tech Chips, Resume, and Profile Content

## 1. Add a Technology Chip (`What I work with.`)
Tech chips are grey (`--text-secondary` on `--surface`) at rest and highlight blue (`--accent`) on hover. Category headers (`Frontend`, `Backend & Systems`, etc.) use `text-[var(--text-primary)]`.

1. **Add the icon key** to `TechIconKey` in `data/skills.ts` and add `{ name: "Display Name", icon: "new-key" }` to the appropriate category in `skillGroups`.
2. **Add the SVG mark** in `components/TechIcon.tsx`:
   - Add a `case "new-key":` returning an inline `<svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">`.
   - Use `currentColor` (`stroke` / `fill`) with no background wrapper so it inherits chip text and hover colors cleanly.

## 2. Refresh the Resume PDF
Resume settings live in `config/site.ts` (`siteConfig.resume`).

- **Option A — Update local `public/resume.pdf` from Google Drive**:
  1. Find the latest resume file ID via `gdrive`:
     ```bash
     gdrive readonly search --type pdf --json
     ```
  2. Download it directly to `public/resume.pdf`:
     ```bash
     gdrive readonly download <FILE_ID> --out /Users/aniketh/portfolio/site/public/resume.pdf
     ```
  3. Update `driveFileId` (and `downloadName` if needed) in `config/site.ts`.
- **Option B — Live Google Drive link**:
  - If the Drive file has **"Anyone with the link"** enabled, set `siteConfig.resume.href` in `config/site.ts` to:
    `https://drive.google.com/uc?export=download&id=<FILE_ID>`
  - Both the Hero (`SocialLinks showResume`) and `Footer` read `siteConfig.resume` automatically.

## 3. Update Profile, Socials, Polaroid, or Interests
- **Email / Social links / Name**: Edit `config/site.ts`.
- **Hero copy**: Edit `app/page.tsx` (keep the `<h1>` concise and Hero paragraphs tight).
- **About story**: Edit `app/about/page.tsx`.
- **Personal interests ("Life outside the terminal.")**: Edit `data/interests.ts` (and `components/InterestVignette.tsx` if changing vignettes).
- **Polaroid**: Typographic cover lives in `components/FieldNotesArtwork.tsx`; to switch to a real photo, drop the image in `public/images/` and pass `src={siteConfig.profileImage.src}` to `<PolaroidCard />` in `app/page.tsx` (after updating `config/site.ts`).

## 4. Verify
```bash
npx tsc --noEmit && npm run lint && npm run build
```
