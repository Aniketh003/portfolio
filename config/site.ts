export const siteConfig = {
  name: "Dathrao Busavaly",
  shortName: "Dathrao",
  role: "Full-Stack Software Engineer",
  location: "Hyderabad, India",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://anikethbusavale.dev"),
  description:
    "Personal portfolio of Dathrao Busavaly — Full-Stack Software Engineer working across web platforms, backend systems, AI-native software, and custom hardware-connected products.",
  status: {
    show: true,
    label: "Hyderabad, IN",
  },
  /**
   * Replace `src` with your own photo placed in `public/images/` (e.g. "/images/profile.jpg").
   */
  profileImage: {
    src: "/images/profile.svg",
    alt: "Dathrao Busavaly — editorial portrait placeholder",
    caption: "Somewhere in Hyderabad, India.",
  },
  resume: {
    label: "Download Resume",
    shortLabel: "Resume",
    href: "https://drive.google.com/uc?export=download&id=12ooaDwHzOlj2GEh1kPeTip5QL6gHA0z2",
    downloadName: "Dathrao_Busavaly_Resume.pdf",
    // Live Google Drive file: Dathrao Busavale - Software Engineer Resume.pdf
    // Shared as "Anyone with the link (Viewer)" so in-place Drive updates reflect automatically.
    driveFileId: "12ooaDwHzOlj2GEh1kPeTip5QL6gHA0z2",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/aniketh03/",
    github: "https://github.com/Aniketh003",
    twitter: "https://x.com/Aniketh003",
    email: "dathraobusavaly@gmail.com",
  },
  nav: [
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/#experience" },
    { label: "About", href: "/about" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
