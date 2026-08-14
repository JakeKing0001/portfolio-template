"use client";

import { useState }    from "react";
import { Send, Mail, MapPin, Code2, BriefcaseBusiness, MessageCircle } from "lucide-react";
import SectionLabel     from "./SectionLabel";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  // ── EDIT: wire this up to your email service (Resend, Formspree, etc.) ──
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // Simulate async send
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("sent");
  }

  return (
    <section id="contact" className="py-28 bg-surface-900/40">
      <div className="max-w-6xl mx-auto px-6">

        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div className="mb-14">
          <SectionLabel number="04" label="Get In Touch" />
          <h2 className="font-serif text-4xl md:text-5xl leading-tight text-ink-50 max-w-lg">
            Let’s build something{" "}
            <em className="not-italic text-gradient">together.</em>
          </h2>
          <p className="mt-4 text-ink-400 text-lg max-w-md">
            {/* ── EDIT: your contact copy ──────────────────────────────── */}
            Whether it’s a freelance project, an internship opportunity, or
            just a chat about React — my inbox is always open.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* ── Contact form ─────────────────────────────────────────────── */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-[11px] tracking-widest text-ink-600 uppercase mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Jane Smith"
                  className="w-full px-4 py-3 bg-surface-800 border border-white/[0.07] rounded-sm text-sm text-ink-50 placeholder-ink-600 focus:outline-none focus:border-accent-400/40 focus:ring-1 focus:ring-accent-400/20 transition-colors"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] tracking-widest text-ink-600 uppercase mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="jane@company.com"
                  className="w-full px-4 py-3 bg-surface-800 border border-white/[0.07] rounded-sm text-sm text-ink-50 placeholder-ink-600 focus:outline-none focus:border-accent-400/40 focus:ring-1 focus:ring-accent-400/20 transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block font-mono text-[11px] tracking-widest text-ink-600 uppercase mb-2">
                Subject
              </label>
              <input
                type="text"
                placeholder="Internship opportunity / Freelance project / Just saying hi"
                className="w-full px-4 py-3 bg-surface-800 border border-white/[0.07] rounded-sm text-sm text-ink-50 placeholder-ink-600 focus:outline-none focus:border-accent-400/40 focus:ring-1 focus:ring-accent-400/20 transition-colors"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] tracking-widest text-ink-600 uppercase mb-2">
                Message
              </label>
              <textarea
                required
                rows={5}
                placeholder="Tell me about your project or opportunity…"
                className="w-full px-4 py-3 bg-surface-800 border border-white/[0.07] rounded-sm text-sm text-ink-50 placeholder-ink-600 focus:outline-none focus:border-accent-400/40 focus:ring-1 focus:ring-accent-400/20 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status !== "idle"}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent-400 text-surface-950 font-semibold text-sm rounded-sm hover:bg-accent-300 disabled:opacity-60 transition-all duration-200 shadow-[0_0_20px_rgba(255,183,0,0.2)]"
            >
              {status === "sending" ? (
                "Sending…"
              ) : status === "sent" ? (
                "Message sent ✓"
              ) : (
                <>
                  <Send size={14} />
                  Send Message
                </>
              )}
            </button>
          </form>

          {/* ── Right: info + socials ─────────────────────────────────────── */}
          <div className="flex flex-col gap-8 pt-2">

            {/* Direct contact */}
            <div className="space-y-4">
              {/* ── EDIT: your real email and location ──────────────────── */}
              <div className="flex items-center gap-3 text-sm text-ink-400">
                <Mail size={15} className="text-accent-400 shrink-0" />
                <a
                  href="mailto:alex.dev@gmail.com"
                  className="hover:text-ink-50 transition-colors"
                >
                  alex.dev@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-ink-400">
                <MapPin size={15} className="text-accent-400 shrink-0" />
                <span>Davis, California · Open to remote</span>
              </div>
            </div>

            {/* Response time badge */}
            <div className="inline-flex items-center gap-3 px-5 py-4 rounded-sm bg-surface-800 border border-white/[0.06]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)] shrink-0" />
              <div>
                <p className="text-sm font-medium text-ink-50">Usually replies within 24 hours</p>
                <p className="text-xs text-ink-600 mt-0.5">Mon – Fri, 9 AM – 8 PM PST</p>
              </div>
            </div>

            {/* Social links */}
            <div>
              <p className="font-mono text-[11px] tracking-widest text-ink-600 uppercase mb-4">
                Find me online
              </p>
              <div className="flex gap-4">
                {/* ── EDIT: update href values ────────────────────────── */}
                {[
                  { icon: Code2, href: "https://github.com", label: "GitHub" },
                  { icon: BriefcaseBusiness, href: "https://linkedin.com", label: "LinkedIn" },
                  { icon: MessageCircle, href: "https://twitter.com", label: "Twitter" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-center w-10 h-10 rounded-sm bg-surface-800 border border-white/[0.07] text-ink-600 hover:text-ink-50 hover:border-white/20 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
