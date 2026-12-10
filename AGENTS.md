# AGENTS.md

## Commands

```bash
npm run dev          # dev server on :4321 (HMR)
npm run build        # static build → dist/
```

There is no test suite, linter, or formatter configured. Verification is manual via the dev server.

`npm run preview` **does not work** — the Cloudflare adapter doesn't support it. To preview a build: `cd dist && python3 -m http.server 4322`.

## Version Constraints (critical)

Astro is **pinned to v5** (`^5.18.2`). Do not upgrade to v7. These integrations are locked to versions compatible with Astro v5:

| Package | Pinned to | Reason |
|---------|-----------|--------|
| `astro` | `^5.18.2` | v7 breaks `@astrojs/tailwind` |
| `@astrojs/tailwind` | `^6.0.2` | Only supports Astro 3–5 |
| `@astrojs/cloudflare` | `^12.6.13` | v14 requires Astro 7 |
| `@astrojs/react` | `^4.4.2` | v7 requires Astro 7 |
| `tailwindcss` | `^3.4.0` | v3, not v4 |

If you run `npm install <package>` without a version, npm may resolve a version incompatible with Astro v5. Always check peer deps first.

## Architecture

**Static Astro site** deployed to Cloudflare Pages. Tailwind v3 for styling. React used only for interactive "islands" — everything else is zero-JS Astro.

```
src/
├── components/
│   ├── interactive/    # React components (.tsx) — client-side JS
│   └── ui/             # Astro components (.astro) — server-rendered
├── content/
│   ├── projects/       # Spanish project markdown files
│   └── projectsEn/     # English project markdown files
├── i18n/               # Translation dictionaries (es.ts, en.ts)
├── layouts/            # BaseLayout.astro (all pages must use this)
├── lib/utils.ts        # cn() helper (clsx + tailwind-merge)
├── pages/              # File-based routing
└── styles/global.css   # Base styles, theme variables, custom utilities
```

### React Island Pattern

React components live in `src/components/interactive/`. They are wrapped by an `.astro` file in `src/components/ui/` that passes the `client:` directive. **Always import the `.astro` wrapper, never the `.tsx` directly.**

```
interactive/Hero.tsx          ← React implementation
ui/Hero.astro                 ← Astro wrapper with client:load
```

Current islands (8 total):
- `Hero` (client:load) — Homepage hero with scroll animations
- `VideoPlayer` (client:visible) — Custom video player with controls
- `SmoothScroll` (client:load) — Lenis smooth scrolling (respects reduced motion)
- `MobileMenuToggle` (client:load) — Mobile navigation menu
- `ThemeToggle` (client:load) — Dark/light mode toggle
- `FilterBar` (client:load) — Work page category filters with URL sync
- `FeaturedProjects` (client:load) — Homepage carousel with navigation arrows
- `ContactForm` (client:load) — Qualifying contact form with mailto fallback (project type, timeline, budget, privacy consent)

### Content Collections

Projects are markdown files in `src/content/projects/` with a Zod schema in `src/content/config.ts`. The schema includes fields for context (venue, city, runDuration), reliability ("what could have failed"), and credits (team members). Dynamic routes use `getStaticPaths()`:

```astro
---
import { getCollection } from 'astro:content';
const projects = await getCollection('projects');
---
```

Case study pages at `src/pages/work/[slug].astro` render markdown body via `const { Content } = await project.render()` (not destructured from the project object — that pattern breaks in Astro v5). Case studies display a context strip (client, venue, city, year, run duration), challenge/solution/outcome sections, a reliability section, and a credits section.

## Design System

All tokens are in `tailwind.config.js` and `src/styles/global.css`. Key conventions:

- **Colors**: semantic names — `bg-bg`, `text-text`, `text-muted`, `border-border`, `text-accent`. Not raw hex values.
- **Theme**: CSS variables in `:root` (dark) and `html.light` (light) enable instant theme switching
- **Accent**: Use `text-accent-ink` for WCAG AA compliant accent text (theme-aware)
- **Typography**: use component wrappers (`Heading`, `Body`, `Label`, `Mono`, `Caption`), not raw font classes. These are the only components allowed to set font family/size.
- **Spacing**: custom values exist — `py-26`, `py-section`, `space-y-22`. Check `tailwind.config.js` before using arbitrary values.
- **Animations**: `animate-fade-in`, `animate-fade-up`, `duration-museum`, `ease-museum`.
- **Class merging**: always use `cn()` from `@/lib/utils`, never string concatenation.
- **Path alias**: `@/` → `src/`.

### Mobile-first

All components use mobile-first breakpoints. Base styles target mobile (<640px), enhanced with `sm:`, `md:`, `lg:` prefixes. New components must follow this pattern.

### Tailwind base styles

`applyBaseStyles: false` is set in `astro.config.mjs`. Base styles (body bg/color/font, heading defaults, reduced motion, selection color) are in `src/styles/global.css` via `@layer base`. Do not re-enable `applyBaseStyles` — it would inject Tailwind's Preflight and break the design.

## Fonts

Self-hosted via `@fontsource` packages (imported in `BaseLayout.astro`). Three families:
- **Fraunces** (`font-display`) — editorial serif, headlines
- **Inter** (`font-sans`) — body, UI
- **JetBrains Mono** (`font-mono`) — labels, code, technical text

**Note:** Fonts are bundled locally (656 KB total), no external CDN requests.

## Internationalization (i18n)

Two locales: **Spanish** (default, at root `/`) and **English** (at `/en/...`).

### Translation infrastructure

```
src/i18n/
├── index.ts    # t() helper, Locale/TranslationKey types, getLocalizedUrl()
├── es.ts       # Spanish dictionary (source of truth for keys)
└── en.ts       # English dictionary (typed against es.ts keys)
```

- **`t(locale, key)`** — looks up a translation. Falls back to Spanish if key missing in target locale.
- **`TranslationKey`** — derived from `es.ts` keys. TypeScript enforces both dictionaries have the same keys.
- **`Astro.currentLocale`** — available in all `.astro` files (pages, layouts, components). Components use it directly.
- **React components** — receive translated strings as props from their `.astro` wrappers (no access to `Astro`).

### URL structure

| Spanish (default) | English |
|-------------------|---------|
| `/` | `/en/` |
| `/about` | `/en/about` |
| `/work` | `/en/work` |
| `/work/[slug]` | `/en/work/[slug]` |

Configured in `astro.config.mjs` with `prefixDefaultLocale: false`.

### Content collections

Two collections with identical schemas:
- `projects` → `src/content/projects/` (Spanish)
- `projectsEn` → `src/content/projectsEn/` (English)

Pages select the collection based on locale. Untranslated projects are skipped (not fallback).

### Language switcher

`LanguageSwitcher.astro` — appears in both desktop nav and mobile menu. Computes the alternate URL preserving the current path.

### Adding a new string

1. Add the key to `src/i18n/es.ts` with Spanish text
2. Add the same key to `src/i18n/en.ts` with English text (TypeScript will enforce it)
3. Use `t(locale, 'your.key')` in the component

## Pages

| Route | File | Notes |
|-------|------|-------|
| `/` | `pages/index.astro` | Homepage — Hero → CapabilitiesGrid → FeaturedProjects → ProcessSection → StatsSection → CTASection → Footer |
| `/work` | `pages/work/index.astro` | Portfolio grid from content collections |
| `/work/[slug]` | `pages/work/[slug].astro` | Case study with context strip, reliability section, credits |
| `/services` | `pages/services.astro` | 5 service categories |
| `/about` | `pages/about.astro` | Background, philosophy, approach |
| `/contact` | `pages/contact.astro` | Contact info + qualifying form (project type, timeline, budget, privacy) |
| `/*` (catch-all) | `pages/404.astro` | Custom 404, no nav/footer |
| `/en/*` | `pages/en/*` | English versions of all pages above |

All pages except 404 use `BaseLayout`, `Navigation`, and `Footer`.

## Gotchas

- **React import**: `.tsx` files using JSX must `import React` explicitly alongside named imports (`import React, { useState } from 'react'`), or the build fails with "React is not defined".
- **Content rendering**: Use `await project.render()` to get `Content`, not `const { Content } = project`.
- **No `npm run preview`**: Use a static file server on `dist/`.
- **Cloudflare SESSION binding warning**: The build logs a warning about a missing `SESSION` KV binding. This is harmless for static output — ignore it.
- **Sharp warning**: Cloudflare adapter warns about sharp. Non-issue for static builds.
- **`getStaticPaths()` and locale**: `Astro.currentLocale` is NOT available inside `getStaticPaths()`. Hardcode the collection name (`'projects'` for Spanish, `'projectsEn'` for English) directly in each file's `getStaticPaths()`.
- **English page import paths**: Pages under `src/pages/en/` need `../../` to reach `src/`. Pages under `src/pages/en/work/` need `../../../`.
- **Adding translation keys**: Always add to `es.ts` first, then `en.ts`. TypeScript enforces both dictionaries have identical keys.
