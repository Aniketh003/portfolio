export type TechIconKey =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "swiftui"
  | "nodejs"
  | "rest-apis"
  | "microservices"
  | "microfrontends"
  | "distributed-systems"
  | "ai-engineering"
  | "ai-assisted"
  | "automation"
  | "devtools"
  | "aws"
  | "s3"
  | "opensearch"
  | "firebase"
  | "databases";

export interface SkillItem {
  name: string;
  icon: TechIconKey;
}

export interface SkillGroupData {
  category: string;
  items: SkillItem[];
}

export const skillGroups: SkillGroupData[] = [
  {
    category: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "SwiftUI", icon: "swiftui" },
    ],
  },
  {
    category: "Backend & Systems",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "REST APIs", icon: "rest-apis" },
      { name: "Microservices", icon: "microservices" },
      { name: "Microfrontends", icon: "microfrontends" },
      { name: "Distributed Systems", icon: "distributed-systems" },
    ],
  },
  {
    category: "AI & Development",
    items: [
      { name: "AI Engineering", icon: "ai-engineering" },
      { name: "AI-assisted Development", icon: "ai-assisted" },
      { name: "Automation", icon: "automation" },
      { name: "Developer Tooling", icon: "devtools" },
    ],
  },
  {
    category: "Cloud & Data",
    items: [
      { name: "AWS", icon: "aws" },
      { name: "S3", icon: "s3" },
      { name: "OpenSearch", icon: "opensearch" },
      { name: "Firebase", icon: "firebase" },
      { name: "Databases", icon: "databases" },
    ],
  },
];
