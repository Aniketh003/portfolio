---
name: add-experience
description: >-
  Add a new company, promotion, or internship role to the Experience timeline.
  Use when the user mentions a new job, role change, promotion, updated dates,
  or changes to CDK Global or other work history.
---

# Add or Update Work Experience

Experience data lives in `data/experience.ts` and is rendered by `components/ExperienceTimeline.tsx`.

## Data Model

Each company is an `ExperienceEntry` containing a `roles: ExperienceRole[]` array rendered in reverse-chronological order. The first role (`index === 0`) automatically receives the active `--accent` timeline indicator dot.

```ts
{
  id: "company-slug",
  company: "Company Name",
  companyUrl: "https://company.com",
  period: "Aug 2024 — Present",
  location: "Hyderabad, India",
  roles: [
    {
      id: "role-id",
      title: "Role Title",
      employmentType: "Full-time", // or "Internship", "Contract"
      period: "Month Year — Present",
      location: "City, Country · On-site",
      summary: "Concise 1-2 sentence summary of scope.",
      highlights: [
        "Factual bullet describing systems, APIs, or workflows owned.",
      ],
      skills: ["TypeScript", "Spring Boot", "PostgreSQL"],
    },
  ],
}
```

## Steps

1. **Gather factual details only**: Confirm role title, employment type, start/end dates, location, and concrete responsibilities (from the user or `public/resume.pdf`). Never invent metrics or dates.
2. **Edit `data/experience.ts`**:
   - **Promotion / new role at an existing company**: Prepend the new role object to `entry.roles` and update the company's overall `period`.
   - **New company**: Prepend a new `ExperienceEntry` object to `experienceData`.
3. **Sync Current Role Mentions (if your current job or title changed)**:
   - Update the Hero intro line in `app/page.tsx` (`I'm Aniketh, a Software Engineer at ...`).
   - Update **"The Engineer"** section in `app/about/page.tsx`.
4. **Verify**:
   ```bash
   npx tsc --noEmit && npm run lint && npm run build
   ```
