import rawProjects from "@/data/projects.json";

export type FeatureStatus = "implemented" | "pre-wired" | "planned";

export interface ProjectFeature {
  title: string;
  description: string;
  status: FeatureStatus;
}

export interface ProjectArchitectureLayer {
  name: string;
  detail: string;
}

export interface ProjectArchitecture {
  summary: string;
  layers: ProjectArchitectureLayer[];
}

export interface ProjectDecision {
  decision: string;
  rationale: string;
  tradeoff: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  date: string;
  featured: boolean;
  tags: string[];
  githubUrl: string;
  liveUrl: string | null;
  coverImage: string;
  coverCaption: string;
  gallery: ProjectGalleryItem[];
  overview: string;
  problem: string;
  features: ProjectFeature[];
  architecture: ProjectArchitecture;
  technicalDecisions: ProjectDecision[];
  highlights: string[];
  learnings: string;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isValidProject(entry: unknown): entry is Project {
  if (!entry || typeof entry !== "object") return false;
  const p = entry as Record<string, unknown>;

  const requiredStrings = [
    "slug",
    "title",
    "tagline",
    "summary",
    "date",
    "githubUrl",
    "coverImage",
    "coverCaption",
    "overview",
    "problem",
    "learnings",
  ];

  for (const key of requiredStrings) {
    if (typeof p[key] !== "string" || (p[key] as string).trim().length === 0) {
      return false;
    }
  }

  if (typeof p.featured !== "boolean") return false;
  if (p.liveUrl !== null && typeof p.liveUrl !== "string") return false;
  if (!isStringArray(p.tags) || !isStringArray(p.highlights)) return false;
  if (!Array.isArray(p.gallery) || !Array.isArray(p.features) || !Array.isArray(p.technicalDecisions)) {
    return false;
  }

  for (const item of p.gallery) {
    if (!item || typeof item !== "object") return false;
    const g = item as Record<string, unknown>;
    if (
      typeof g.src !== "string" ||
      g.src.trim().length === 0 ||
      typeof g.alt !== "string" ||
      g.alt.trim().length === 0 ||
      typeof g.caption !== "string" ||
      g.caption.trim().length === 0
    ) {
      return false;
    }
  }

  const arch = p.architecture as Record<string, unknown> | undefined;
  if (!arch || typeof arch.summary !== "string" || !Array.isArray(arch.layers)) {
    return false;
  }

  return true;
}

export function validateProjects(data: unknown): Project[] {
  if (!Array.isArray(data)) {
    throw new Error("projects.json must contain an array of projects.");
  }

  const validated: Project[] = [];
  const seenSlugs = new Set<string>();

  for (const item of data) {
    if (!isValidProject(item)) {
      throw new Error("Invalid project entry detected in data/projects.json.");
    }
    if (seenSlugs.has(item.slug)) {
      throw new Error(`Duplicate project slug detected: "${item.slug}".`);
    }
    seenSlugs.add(item.slug);
    validated.push(item);
  }

  return validated;
}

const projects: Project[] = validateProjects(rawProjects);

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): Project | undefined {
  if (projects.length <= 1) return undefined;
  const index = projects.findIndex((project) => project.slug === currentSlug);
  if (index === -1) return projects[0];
  return projects[(index + 1) % projects.length];
}
