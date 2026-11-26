export const siteConfig = {
  name: "Dathrao Busavaly",
  shortName: "Dathrao",
  role: "Full-Stack Software Engineer",
  location: "Hyderabad, India",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://anikethbusavale.dev",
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
    href: "/resume.pdf",
    downloadName: "Dathrao_Busavaly_Resume.pdf",
    // Latest file in Google Drive: Dathrao_Busavaly_Updated.pdf (modified 2026-11-25)
    // Currently private in Drive. If you enable "Anyone with the link (Viewer)" on this file
    // and update it in-place via Drive "Manage versions", switch `href` to:
    // "https://drive.google.com/uc?export=download&id=1Uyxv_ETlt87TkVT2vYU3sjfX0JnyRkui"
    driveFileId: "1Uyxv_ETlt87TkVT2vYU3sjfX0JnyRkui",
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
