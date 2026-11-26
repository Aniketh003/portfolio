import type { TechIconKey } from "@/data/skills";

interface TechIconProps {
  icon: TechIconKey;
}

export function TechIcon({ icon }: TechIconProps) {
  switch (icon) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M9 16V8.5L16.5 18M15 8.5V13"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M7.5 11.5H11.5M9.5 11.5V17.5M16.5 12.2C16 11.7 15.2 11.5 14.5 11.7C13.6 11.9 13.3 12.7 13.7 13.4C14.1 14 15.8 14.2 16.4 15C17 15.8 16.6 17.1 15.4 17.4C14.5 17.6 13.6 17.3 13 16.7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M10.5 11.5V16C10.5 17 9.8 17.5 9 17.5C8.3 17.5 7.8 17.1 7.6 16.6M16.5 12.2C16 11.7 15.2 11.5 14.5 11.7C13.6 11.9 13.3 12.7 13.7 13.4C14.1 14 15.8 14.2 16.4 15C17 15.8 16.6 17.1 15.4 17.4C14.5 17.6 13.6 17.3 13 16.7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "swiftui":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M7.5 15.5C10.5 16.2 13.6 15.2 16 12.5C14.2 13.2 12.5 12.7 11 11.5C12.5 12 14 11.8 15.3 10.6C13.5 10.8 11.7 9.8 10.2 8.2C11.6 10.2 12.6 11.8 13.2 13.2C11.1 13.8 9.2 13.3 7.5 11.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 14.8V9.2L14.8 14.8V9.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "rest-apis":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            d="M7 8L3.5 12L7 16M17 8L20.5 12L17 16M13.5 6.5L10.5 17.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "microservices":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect x="9" y="3" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="3" y="15" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="15" y="15" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12 8V11.5M12 11.5H6V15M12 11.5H18V15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "microfrontends":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 9H21M11 9V20" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case "distributed-systems":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="5.5" cy="17.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="18.5" cy="17.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M10.8 7L6.7 15.5M13.2 7L17.3 15.5M7.8 17.5H16.2"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );

    case "ai-engineering":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            d="M12 3L14.2 9.8L21 12L14.2 14.2L12 21L9.8 14.2L3 12L9.8 9.8L12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "ai-assisted":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M7 10L9.5 12L7 14M11.5 14H15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16.8" cy="8.2" r="1" fill="currentColor" />
        </svg>
      );

    case "automation":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            d="M17.5 8.5A6.5 6.5 0 0 0 6.2 9M6.5 15.5A6.5 6.5 0 0 0 17.8 15"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M15 8.5H18V5.5M9 15.5H6V18.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "devtools":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            d="M14.7 6.3A4.5 4.5 0 0 0 9.4 12.6L4.6 17.4A1.4 1.4 0 0 0 6.6 19.4L11.4 14.6A4.5 4.5 0 0 0 17.7 9.3L15.1 11.9L12.1 8.9L14.7 6.3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            d="M7 14.5H17.2A3.3 3.3 0 0 0 17.6 7.9A4.8 4.8 0 0 0 8.3 6.8A3.8 3.8 0 0 0 7 14.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M5 18C9 20.2 15 20.2 19 17.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "s3":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            d="M5.5 6.5L6.8 18.2C6.9 19.2 9.2 20 12 20C14.8 20 17.1 19.2 17.2 18.2L18.5 6.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case "opensearch":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M15 15L20 20M8 10.5H13M10.5 8V13"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "firebase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            d="M6.5 16.5L8.2 4.5L11.8 10.8M6.5 16.5L12 20L17.5 16.5L15.6 6.8L6.5 16.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "databases":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.6" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5 6V18C5 19.4 8.1 20.6 12 20.6C15.9 20.6 19 19.4 19 18V6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5 12C5 13.4 8.1 14.6 12 14.6C15.9 14.6 19 13.4 19 12"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
}
