# Priyanshu Ranjan — Portfolio

Personal portfolio site for Priyanshu Ranjan, Software Engineer / Full Stack
Developer / AI Enthusiast. Built with React 19, TypeScript, Vite, Tailwind
CSS, Framer Motion, GSAP, and Lenis.

## Design direction

The visual language borrows from a developer's actual tools — a terminal
window, `git log`, `package.json`, commit-style timelines — rather than
generic portfolio conventions. Dark, blue-accented, premium, restrained.

- **Palette:** near-black base (`#05070D`) with signal-blue (`#3C6BF0`) and
  ice-cyan (`#6EE7F9`) accents.
- **Type:** Space Grotesk (display) + Inter (body) + JetBrains Mono (labels,
  terminal text, tags).
- **Signature element:** the hero's typed `whoami --role=...` terminal
  sequence and the live "status: online" chip carried through the navbar
  and footer.

## Stack

| Concern            | Tool                     |
| ------------------- | ------------------------ |
| Framework            | React 19 + TypeScript     |
| Build tool            | Vite 6                   |
| Styling               | Tailwind CSS 3            |
| Animation (UI)         | Framer Motion            |
| Animation (scroll/FX)   | GSAP + ScrollTrigger      |
| Smooth scroll          | Lenis                    |
| Icons                 | react-icons               |
| Contact form           | EmailJS                  |
| Deployment             | Vercel                   |

## Getting started

```bash
npm install
cp .env.example .env   # then fill in your EmailJS keys
npm run dev
```

### Environment variables

The contact form uses [EmailJS](https://www.emailjs.com/) so there's no
backend to host. Create a free account, connect an email service, and set:

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

Your EmailJS template should expect `from_name`, `reply_to`, and `message`
variables — these are what `src/lib/emailjs.ts` sends.

Until these are set, the form will show a clear "EmailJS is not configured"
message instead of failing silently.

## Scripts

```bash
npm run dev       # start local dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

## Project structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer, Layout (Lenis + ambient background)
│   ├── sections/      # Hero, Work, Experience, Skills, About, Contact
│   └── ui/            # Button, Badge, Input, ProjectCard, TimelineItem, ...
├── hooks/             # useLenis, useActiveSection, useContactForm, ...
├── lib/                # data.ts (all content), utils.ts, emailjs.ts, gsap.ts
├── types/              # shared TypeScript interfaces
├── App.tsx
├── main.tsx
└── index.css
```

All editable content — name, bio, projects, experience, skills, socials —
lives in **`src/lib/data.ts`**. Update that one file to change what the site
says without touching any component.

## Deployment (Vercel)

This repo is pre-configured for zero-config Vercel deployment via
`vercel.json`.

1. Push this repo to GitHub.
2. Import it in [Vercel](https://vercel.com/new).
3. Add the three `VITE_EMAILJS_*` environment variables in the Vercel
   project settings (Settings → Environment Variables).
4. Deploy. Framework preset, build command, and output directory are already
   set via `vercel.json`.

### Before going live

- Replace `public/resume.pdf` with your actual resume (a clean placeholder
  generated from your real bio data is included).
- Update the domain in `public/robots.txt` and `public/sitemap.xml` once you
  have a production URL.
- Replace `public/og-image.png` if you want a custom share-card image.

## Accessibility & performance notes

- All interactive elements have visible keyboard focus rings.
- Animations respect `prefers-reduced-motion` (Lenis, typewriter, and CSS
  transitions all check it).
- Form fields have associated labels and `role="alert"` error messages.
- Single JS bundle, no unused dependencies, production build verified with
  `vite build` + `tsc -b` on every phase of this build.
