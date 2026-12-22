"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/app/components/theme-toggle";

const navigation = [
  { label: "Explore", href: "/research" },
  { label: "Search", href: "/search" },
  { label: "Publications", href: "/publications" },
  { label: "Experiments", href: "/experiments" },
  { label: "Evaluation", href: "/findings" },
  { label: "About", href: "/about" },
];

function isCurrentPath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="ARENA Research Observatory home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="13.2" />
              <ellipse cx="18" cy="18" rx="6.1" ry="13.2" />
              <path d="M5 18h26M8.8 9.5l18.4 17M27.2 9.5l-18.4 17" />
              <circle className="brand-core" cx="18" cy="18" r="2.2" />
            </svg>
          </span>
          <span className="brand-wordmark">
            <strong>ARENA</strong>
            <span>RESEARCH OBSERVATORY</span>
          </span>
        </Link>

        <nav className="desktop-navigation" aria-label="Primary navigation">
          {navigation.map((item) => {
            const active = isCurrentPath(pathname, item.href);
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={active ? "nav-link is-active" : "nav-link"}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <details className="mobile-navigation" id="mobile-navigation">
            <summary aria-label="Open navigation menu">
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </summary>
            <nav aria-label="Mobile navigation">
              <Link href="/" onClick={closeMobileNavigation}>Home</Link>
              {navigation.map((item) => {
                const active = isCurrentPath(pathname, item.href);
                return (
                  <Link
                    aria-current={active ? "page" : undefined}
                    href={item.href}
                    key={item.href}
                    onClick={closeMobileNavigation}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

function closeMobileNavigation() {
  const menu = document.getElementById("mobile-navigation") as HTMLDetailsElement | null;
  if (menu) menu.open = false;
}
