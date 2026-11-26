export interface ExperienceRole {
  id: string;
  title: string;
  employmentType: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  skills?: string[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  roles: ExperienceRole[];
}

export const experienceData: ExperienceEntry[] = [
  {
    id: "cdk-global",
    company: "CDK Global",
    companyUrl: "https://cdkglobal.com",
    period: "Aug 2024 — Present",
    location: "Hyderabad, India",
    roles: [
      {
        id: "cdk-ase",
        title: "Associate Software Engineer",
        employmentType: "Full-time",
        period: "Aug 2025 — Present",
        location: "Hyderabad, India · On-site",
        summary:
          "Transitioned from frontend UI engineering to backend and full-stack platform development, building scalable report pipelines, authentication workflows, and modernized Spring Boot services.",
        highlights: [
          "Develop backend services with Spring Boot, Spring Data JPA, PostgreSQL, and Kafka to modernize legacy scheduled batch processing infrastructure.",
          "Designed and implemented an asynchronous report generation pipeline processing millions of OpenSearch records into downloadable CSV reports with status tracking and secure downloads.",
          "Built a memory-efficient streaming pipeline using PassThrough streams and AWS S3 Multipart Upload for large datasets.",
          "Enhanced the Multi-Factor Authentication (MFA) enrollment workflow by integrating custom application logic with Okta.",
        ],
        skills: [
          "Spring Boot",
          "Java",
          "PostgreSQL",
          "Kafka",
          "AWS S3",
          "OpenSearch",
          "Node.js",
          "Okta",
        ],
      },
      {
        id: "cdk-intern",
        title: "Intern",
        employmentType: "Internship",
        period: "Aug 2024 — Aug 2025",
        location: "Hyderabad, Telangana, India",
        summary:
          "Worked with the CAM team as a UI developer building enterprise administration interfaces and integrating backend APIs.",
        highlights: [
          "Built UI features for the CAM team using React, Redux Toolkit, React Query, TypeScript, and Material UI.",
          "Developed enterprise administration modules and operational dashboards for monitoring scheduled batch executions, timestamps, and failure diagnostics.",
          "Collaborated across frontend and backend teams to design and integrate REST APIs for enterprise applications.",
        ],
        skills: [
          "React",
          "Redux",
          "TypeScript",
          "React Query",
          "Material UI",
          "REST APIs",
        ],
      },
    ],
  },
];
