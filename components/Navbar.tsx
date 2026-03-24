"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#about",    label: "About"    },
  { href: "#skills",   label: "Skills"   },
  { href: "#projects", label: "Projects" },
  { href: "#contact",  label: "Contact"  },
];

export default function Navbar() {
  const [isScrolled,   setIsScrolled]   = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-surface-950/90 backdrop-blur-md border-b border-white/[0.05]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* ── Logo / wordmark ───────────────────────────────────────────── */}
        <a
          href="#hero"
          className="font-mono text-sm font-semibold tracking-widest text-ink-50 hover:text-accent-400 transition-colors"
        >
          {/* ── EDIT: change to your initials or name ─────────────────── */}
          <span className="text-accent-400">{"<"}</span>AC
          <span className="text-accent-400">{" />"}</span>
        </a>

        {/* ── Desktop nav ───────────────────────────────────────────────── */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="font-mono text-xs tracking-widest text-ink-400 hover:text-ink-50 uppercase transition-colors duration-200"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="ml-4 inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-accent-400/40 bg-accent-400/5 text-accent-400 font-mono text-xs tracking-widest uppercase hover:bg-accent-400/15 transition-all duration-200"
            >
              Hire Me
            </a>
          </li>
        </ul>

        {/* ── Mobile menu toggle ────────────────────────────────────────── */}
        <button
          className="md:hidden text-ink-400 hover:text-ink-50 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* ── Mobile dropdown ───────────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-900/95 backdrop-blur-md border-b border-white/[0.06]">
          <ul className="flex flex-col px-6 py-4 gap-5">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-sm tracking-widest text-ink-200 uppercase"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
