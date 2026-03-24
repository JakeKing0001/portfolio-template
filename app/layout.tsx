import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // ── Edit these for each buyer ──────────────────────────────────────────
  title: "Alex Carter — Frontend Developer",
  description:
    "Computer Science student & frontend developer passionate about building beautiful, accessible web experiences.",
  keywords: ["frontend developer", "react developer", "web developer portfolio"],
  // ── Open Graph (social sharing preview) ───────────────────────────────
  openGraph: {
    title: "Alex Carter — Frontend Developer",
    description: "CS student building clean, modern web interfaces.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      {/*
        ── FONT STRATEGY ──────────────────────────────────────────────────
        Fonts are loaded via @import in globals.css to keep this file clean.
        The CSS variables --font-sans / --font-mono / --font-serif map the
        Google Font families to Tailwind's font-sans / font-mono / font-serif.
      */}
      <body className="bg-surface-950 text-ink-50 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
