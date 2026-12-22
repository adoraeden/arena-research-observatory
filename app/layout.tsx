import type { Metadata } from "next";
import Script from "next/script";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import "./globals.css";

const themeInitialization = `(() => {
  try {
    const savedTheme = window.localStorage.getItem("arena-observatory-theme");
    const theme = savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    document.documentElement.dataset.theme = theme;
  } catch {
    document.documentElement.dataset.theme = "dark";
  }
})();`;

export const metadata: Metadata = {
  title: {
    default: "ARENA Research Observatory",
    template: "%s | ARENA Research Observatory",
  },
  description:
    "A research archive exploring adaptive intelligence, artificial life and learning systems through the ARENA project.",
  applicationName: "ARENA Research Observatory",
  keywords: [
    "adaptive intelligence",
    "artificial life",
    "agent research",
    "machine learning",
    "ARENA",
    "research archive",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark light" />
      </head>
      <body>
        <Script
          dangerouslySetInnerHTML={{ __html: themeInitialization }}
          id="theme-initialization"
          strategy="beforeInteractive"
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main className="site-main" id="main-content">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
