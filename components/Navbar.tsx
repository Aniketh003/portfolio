"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const indicatorRef = useRef<HTMLSpanElement | null>(null);

  const isActive = useCallback(
    (href: string) => {
      if (href === "/projects") {
        return pathname === "/projects" || pathname.startsWith("/projects/");
      }
      if (href === "/about") {
        return pathname === "/about";
      }
      return false;
    },
    [pathname]
  );

  const syncIndicator = useCallback(() => {
    const indicator = indicatorRef.current;
    if (!indicator) return;

    const activeItem = siteConfig.nav.find((item) => isActive(item.href));
    const activeEl = activeItem ? linkRefs.current[activeItem.href] : null;

    if (!activeEl) {
      indicator.style.opacity = "0";
      return;
    }

    indicator.style.width = `${activeEl.offsetWidth}px`;
    indicator.style.transform = `translate3d(${activeEl.offsetLeft}px, 0, 0)`;
    indicator.style.opacity = "1";
  }, [isActive]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu when route changes
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
    syncIndicator();
  }, [pathname, syncIndicator]);

  useEffect(() => {
    window.addEventListener("resize", syncIndicator, { passive: true });
    return () => window.removeEventListener("resize", syncIndicator);
  }, [syncIndicator]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color] duration-200 ${
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--bg)]/88 backdrop-blur-md"
          : "border-b border-transparent bg-[var(--bg)]/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between px-5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <Link
            href="/"
            className="font-serif text-[1.1875rem] font-medium tracking-[-0.015em] text-[var(--text-primary)] transition-opacity hover:opacity-80 sm:text-[1.25rem]"
          >
            {siteConfig.name}
          </Link>
          {siteConfig.status.show && (
            <span
              className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-tertiary)] sm:inline-flex"
              aria-label={`Location: ${siteConfig.status.label}`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-80"
                aria-hidden="true"
              />
              {siteConfig.status.label}
            </span>
          )}
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          <div className="relative flex items-center gap-7">
            {siteConfig.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  ref={(el) => {
                    linkRefs.current[item.href] = el;
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[var(--text-primary)]/40 after:transition-transform after:duration-200 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Sliding active-page indicator */}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] bg-[var(--accent)] opacity-0 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </div>

          <div className="ml-1 border-l border-[var(--border)] pl-4">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile navigation controls */}
        <div className="flex items-center gap-1.5 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text-primary)]"
          >
            {mobileOpen ? (
              <X className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated mobile menu drawer */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          mobileOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            aria-hidden={!mobileOpen}
            className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-5 sm:px-6"
          >
            <ul className="flex flex-col gap-4">
              {siteConfig.nav.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <li
                    key={item.href}
                    style={
                      mobileOpen ? { transitionDelay: `${idx * 45}ms` } : undefined
                    }
                    className={`transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      mobileOpen
                        ? "translate-y-0 opacity-100"
                        : "-translate-y-1.5 opacity-0"
                    }`}
                  >
                    <Link
                      href={item.href}
                      tabIndex={mobileOpen ? 0 : -1}
                      onClick={() => setMobileOpen(false)}
                      className={`block font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                        active
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
