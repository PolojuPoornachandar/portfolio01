# Poorna Chandar Poloju — Portfolio

A premium, dark-themed developer portfolio built with Next.js 15, TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Editing content

All copy — name, bio, experience, skills, projects, and contact info — lives in a single file:

```
lib/data.ts
```

Update that file and every section (Hero, About, Experience, Skills, Projects, Contact, Footer) updates automatically.

## Project structure

```
app/            Routes, layout, metadata, sitemap, robots, OG image, contact API route
sections/       Page sections (Hero, About, Experience, Skills, Projects, Contact)
components/
  shared/       Navbar, Footer, AnimatedBackground, CustomCursor, LoadingScreen,
                ScrollProgress, MagneticButton, TiltCard, SkillRing, Reveal, etc.
  ui/           Small reusable primitives (Button, Badge) in shadcn/ui style
hooks/          useMousePosition, useActiveSection, useTypingEffect, useCounter
lib/            data.ts (content) and utils.ts (cn helper)
public/         Static assets — drop project screenshots into public/images
```

## Notes

- The contact form posts to `app/api/contact/route.ts`, which currently logs the
  message server-side. Wire it up to an email provider (Resend, SendGrid, etc.)
  or a database before relying on it in production.
- Fonts (Inter, Space Grotesk) load via `next/font/google` and are self-hosted
  automatically at build time — no runtime request to Google Fonts.
- Update `siteUrl` in `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts` to
  your real domain before deploying.
- lucide-react no longer ships brand/logo icons, so GitHub and LinkedIn glyphs
  are hand-drawn in `components/shared/icons.tsx` to match the lucide style.
