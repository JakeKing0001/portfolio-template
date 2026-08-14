# Next.js Portfolio Template

A responsive, editorial-style portfolio starter for students and junior
developers. The template is built with the Next.js App Router, TypeScript and
Tailwind CSS, with reusable sections that can be adapted without rebuilding the
layout from scratch.

## Highlights

- Responsive single-page layout
- Reusable project, skills, contact and navigation components
- Dark theme with CSS-only motion and hover states
- Semantic section structure and keyboard-friendly navigation
- Centralised colour and typography customisation
- Placeholder content clearly separated from the layout

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Lucide icons

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/JakeKing0001/portfolio-template.git
cd portfolio-template
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser.

## Customise the template

Search the codebase for `EDIT:` to find placeholder content. The main files are:

| File | Purpose |
| --- | --- |
| `app/layout.tsx` | Metadata, title and social preview settings |
| `components/Hero.tsx` | Name, role, introduction and primary links |
| `components/About.tsx` | Biography and personal highlights |
| `components/Skills.tsx` | Skills and technology badges |
| `components/Projects.tsx` | Featured project data |
| `components/Contact.tsx` | Contact details and form UI |
| `tailwind.config.ts` | Accent colours and typography |

The contact form is intentionally a UI stub. Connect it to a server action or a
form provider before publishing a real portfolio, and add validation, spam
protection and a privacy notice appropriate to your use case.

## Quality checks

```bash
npm run lint
npm run build
```

## Project status

This repository is a reusable starter, not a hosted portfolio or a turnkey
production service. Replace all example content, review accessibility with your
final copy and media, connect the contact form, and test the deployed site before
using it professionally.

## Repository hygiene

Generated Next.js output, environment files, local editor settings and dependency
folders are ignored. Commit source files and lockfiles; keep deployment-specific
configuration outside the repository.
