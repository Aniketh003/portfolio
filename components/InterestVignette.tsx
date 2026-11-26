import type { InterestItem } from "@/data/interests";

interface InterestVignetteProps {
  id: InterestItem["id"];
}

export function InterestVignette({ id }: InterestVignetteProps) {
  if (id === "motorcycles") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="h-9 w-9 text-[var(--accent)]"
        aria-hidden="true"
      >
        <circle cx="13" cy="31" r="8" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="36" cy="31" r="8" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="13" cy="31" r="2" fill="currentColor" />
        <circle cx="36" cy="31" r="2" fill="currentColor" />
        <path
          d="M13 31 L22 20 L31 20 L36 31 M22 20 L19 14 L15 14 M29 14 L34 14 L31 20"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "exploring") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="h-9 w-9 text-[var(--accent)]"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="1.4" />
        <circle
          cx="24"
          cy="24"
          r="9"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2.5 3.5"
        />
        <path
          d="M28.5 19.5 L25.5 25.5 L19.5 28.5 L22.5 22.5 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="h-9 w-9 text-[var(--accent)]"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M12 15.5 C 19 20, 29 20, 36 15.5 M12 32.5 C 19 28, 29 28, 36 32.5 M24 9 L24 39"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
