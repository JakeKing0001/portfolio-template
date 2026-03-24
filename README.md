# Next.js Portfolio Template for Students 🚀

A premium, minimal, and production-ready portfolio website template built for
**computer science students and junior developers**. Built with Next.js 14,
React, TypeScript, and Tailwind CSS.

---

## ✨ Features

- ⚡ **Next.js 14 App Router** — fast, SEO-friendly, production-ready
- 🎨 **Dark editorial aesthetic** — premium feel without any paid assets
- 📱 **Fully responsive** — mobile-first, looks great on every screen
- 🧩 **Reusable components** — Navbar, ProjectCard, SectionLabel, and more
- 🎬 **Smooth animations** — CSS-only fade-up and hover effects
- 🔡 **Google Fonts** — DM Sans + Playfair Display + JetBrains Mono
- 🌈 **One-file theming** — change accent color in `tailwind.config.ts`
- ♿ **Accessible** — semantic HTML, ARIA labels, keyboard-navigable

---

## 📁 File Structure

```
.
├── app/
│   ├── globals.css        ← Global styles, dot-grid, animations
│   ├── layout.tsx         ← Root layout, metadata
│   └── page.tsx           ← Page entry — composes all sections
│
├── components/
│   ├── Navbar.tsx         ← Sticky nav with mobile menu
│   ├── Hero.tsx           ← 🌟 Hero section (main screenshot)
│   ├── About.tsx          ← Bio + avatar + highlight pills
│   ├── Skills.tsx         ← Skill bars + tech badge cloud
│   ├── Projects.tsx       ← Featured project grid
│   ├── ProjectCard.tsx    ← Reusable project card component
│   ├── Contact.tsx        ← Contact form + social links
│   ├── Footer.tsx         ← Simple footer
│   └── SectionLabel.tsx   ← Reusable section eyebrow label
│
├── tailwind.config.ts     ← 🎨 Edit colors/fonts here
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🛠 Getting Started

### Prerequisites
- Node.js 18.17+ (LTS recommended)
- npm / yarn / pnpm

### Installation

```bash
# 1. Clone or download this template
git clone https://github.com/yourname/nextjs-portfolio-template

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open http://localhost:3000
```

---

## ✏️ Customization Guide

### 1. Update your personal info

Search for the comment `── EDIT:` throughout the codebase — every piece of
placeholder text is marked for easy replacement.

Key files:
| File | What to edit |
|---|---|
| `app/layout.tsx` | Page title, meta description, OG tags |
| `components/Hero.tsx` | Name, role, intro text, CTA links |
| `components/About.tsx` | Bio paragraphs, highlights list, photo |
| `components/Skills.tsx` | Skill groups + proficiency percentages |
| `components/Projects.tsx` | Project data array (title, description, links) |
| `components/Contact.tsx` | Email address, location, social URLs |
| `components/Footer.tsx` | Name, year |

---

### 2. Change the accent color

Open `tailwind.config.ts` and update the `accent` color palette:

```ts
// tailwind.config.ts
accent: {
  300: "#ffd580",
  400: "#ffb700",   // ← change this hex value
  500: "#e6a400",
},
```

Also update the `--accent` and `--accent-glow` CSS variables in `app/globals.css`:

```css
:root {
  --accent:      #ffb700;  /* ← match tailwind.config accent-400 */
  --accent-glow: rgba(255,183,0,0.18);
}
```

**Popular alternatives:**
| Accent | Vibe |
|--------|------|
| `#00d9a3` (mint green) | Clean, modern dev |
| `#6366f1` (indigo) | Calm, professional |
| `#e879f9` (fuchsia) | Creative, bold |
| `#38bdf8` (sky blue) | Friendly, open |
| `#f97316` (orange) | Energetic, startup-y |

---

### 3. Add your photo

In `components/About.tsx`, replace the placeholder `<div>` with:

```tsx
import Image from "next/image";

<Image
  src="/your-photo.jpg"    // place file in /public/
  alt="Alex Carter"
  width={288}
  height={288}
  className="object-cover"
  priority
/>
```

---

### 4. Wire up the contact form

The form in `components/Contact.tsx` has a `handleSubmit` stub. Popular
free options:

- **[Resend](https://resend.com)** — modern email API, generous free tier
- **[Formspree](https://formspree.io)** — drop-in, no backend needed
- **[EmailJS](https://emailjs.com)** — client-side, no server required

---

### 5. Update project cards

Edit the `PROJECTS` array in `components/Projects.tsx`:

```ts
const PROJECTS: Project[] = [
  {
    number:      "01",
    title:       "Your Project Name",
    tagline:     "Brief type / category",
    description: "What it does and why it matters…",
    tags:        ["React", "Next.js", "…"],
    liveUrl:     "https://your-project.com",
    githubUrl:   "https://github.com/you/repo",
    featured:    true,   // spans 2 columns on desktop
    colorClass:  "bg-gradient-to-r from-accent-400 to-orange-500",
  },
  // …
];
```

---

## 📸 Best Sections to Screenshot for Product Listing

| Screenshot | Section | Tip |
|---|---|---|
| **Hero (main)** | `#hero` | Desktop at 1440×900. The floating stat cards add depth. |
| **Projects grid** | `#projects` | Shows the card design and editorial layout best. |
| **Skills** | `#skills` | Skill bars + badge cloud — shows completeness. |
| **Mobile hero** | `#hero` | Use DevTools at 390×844 (iPhone 14 size). |
| **Full page** | whole page | Use a full-page screenshot extension (GoFullPage). |

---

## 🚀 Deployment

Deploy in one click to **Vercel** (recommended):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or build manually:

```bash
npm run build
npm start
```

---

## 📄 License

This template is licensed for **personal and commercial use**. You may:
- ✅ Use for your own portfolio
- ✅ Sell projects built with this template
- ❌ Resell this template itself

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS.
