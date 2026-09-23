# Drashtin Navadiya — Developer Portfolio

A premium, light-themed developer portfolio built as a high-performance
SaaS-style landing page. Server-rendered, SEO-optimized, and animated.

## Tech Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS** + `tailwindcss-animate`
- **Framer Motion** (entrance, scroll & hover animations)
- **Lucide Icons**
- shadcn-style UI primitives (Button, Badge, Card, Slot)

## Features

- Hero with typing effect, animated code-window illustration, floating tech icons & live tech ticker
- About, **How I Work** (4-step process), Skills (animated proficiency meters), Experience timeline, Featured Projects (with details modal)
- **GitHub Showcase** — live profile, repos & language stats via the GitHub API (ISR, hourly revalidate) with graceful fallback
- Working contact form with validation, honeypot & API route
- Scroll progress bar, animated gradient background, smooth scrolling, scroll-spy nav
- SEO: dynamic metadata, Open Graph & Twitter cards, dynamic OG image, JSON-LD (Person + WebSite), sitemap, robots, web manifest, dynamic favicon
- Mobile-first, fully responsive; reduced motion honoured in both CSS and Framer Motion (`MotionConfig reducedMotion="user"`)
- Accessible: skip-to-content link, visible focus rings, and every text/background pair audited to WCAG AA

## Design tokens

The theme is driven entirely by CSS custom properties on `:root` in
`src/app/globals.css` — components never hardcode a hex. Values are stored as
`R G B` channels so Tailwind's alpha modifiers (`bg-accent/10`) keep working,
and `tailwind.config.ts` maps each one to a semantic colour name:

| Token | Role |
| --- | --- |
| `--background` | page canvas (white) |
| `--surface` | tinted panels, rails, form fields |
| `--card` | raised card surface |
| `--subtle` | meter tracks and hover fills |
| `--foreground` / `--muted` | primary / secondary copy |
| `--border` | hairlines |
| `--accent` (+`-soft`, `-foreground`) | sky-700 primary accent |
| `--secondary` (+`-soft`, `-foreground`) | violet-600 accent |

Changing the palette is a matter of editing those variables — every surface,
badge, meter and button follows.

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

### Environment

Copy `.env.example` to `.env.local`:

```
NEXT_PUBLIC_SITE_URL=https://drashtin.in
GITHUB_TOKEN=        # optional — raises GitHub API rate limit
```

The GitHub showcase works without a token; a token only raises the rate limit.

### Résumé

The downloadable résumé lives at `public/Drashtin_Navadiya_Resume.pdf` and is
linked from the hero "Download Resume" button via `profile.resumeUrl`. Replace
that file (keeping the name) to update the résumé.

## Project Structure

```
src/
  app/                 # App Router: layout, page, route handlers, SEO files
    api/contact/       # contact form endpoint
    opengraph-image.tsx, icon.tsx, sitemap.ts, robots.ts, manifest.ts
  components/
    ui/                # shadcn-style primitives (button, badge, card, slot)
    common/            # section heading, spotlight card, backgrounds, scroll progress, motion provider
    hero/ projects/ contact/ layout/   # feature components
  sections/            # page sections (hero, about, process, skills, experience, projects, github, contact)
  hooks/               # useTypingEffect, useActiveSection, useScrolled
  lib/                 # utils, motion variants, seo config, github fetcher
  data/                # profile, skills, process, experience, projects, stats (single source of truth)
  types/               # shared TypeScript types
public/                # résumé PDF & static assets
```

## Customizing

All content lives in `src/data/*` — edit those files to update copy, skills,
projects and links without touching components.
