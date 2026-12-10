# Studio Project Reference

**Last Updated:** December 9, 2026  
**Purpose:** Quick reference for the current state of the project, how to use it, and how to extend it.

---

## Quick Start

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build (requires static file server)
cd dist && python3 -m http.server 4322
```

**Dev server:** http://localhost:4321  
**Pages:** `/`, `/work`, `/services`, `/about`, `/contact`, `/work/[slug]`, `/privacidad`, `/404`

---

## Project Structure

```
myStudio/
├── astro.config.mjs          # Astro + Tailwind + React + Cloudflare + Sitemap
├── tailwind.config.js        # Design tokens (colors, fonts, spacing, animations)
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript strict mode config
│
├── public/
│   ├── _headers              # Cloudflare Pages headers
│   ├── favicon.svg           # Gold circle on black (dark mode)
│   ├── favicon-light.svg     # Gold circle on cream (light mode)
│   ├── og-default.png        # Default Open Graph image
│   └── robots.txt            # Crawler instructions
│
└── src/
    ├── components/
    │   ├── interactive/      # React components (client-side)
    │   │   ├── Hero.tsx
    │   │   ├── VideoPlayer.tsx
    │   │   ├── SmoothScroll.tsx
    │   │   ├── MobileMenuToggle.tsx
    │   │   ├── ThemeToggle.tsx
    │   │   ├── FilterBar.tsx
    │   │   ├── FeaturedProjects.tsx
    │   │   └── ContactForm.tsx
    │   └── ui/               # Astro components (server-rendered)
    │
    ├── content/
    │   ├── config.ts         # Content collection schema
    │   ├── projects/         # Spanish project markdown files
    │   └── projectsEn/       # English project markdown files
    │
    ├── i18n/
    │   ├── index.ts          # t() helper, types, getLocalizedUrl()
    │   ├── es.ts             # Spanish dictionary (source of truth)
    │   └── en.ts             # English dictionary
    │
    ├── layouts/
    │   └── BaseLayout.astro  # Root layout (fonts, meta, theme, JSON-LD)
    │
    ├── lib/
    │   └── utils.ts          # cn() helper for class merging
    │
    ├── pages/                # File-based routing
    │   └── en/               # English versions of all pages
    │
    └── styles/
        └── global.css        # Base styles, theme variables, utilities
```

---

## Technology Stack

- **Framework:** Astro v5.18.2 (static site generation)
- **Styling:** Tailwind CSS v3.4.0
- **React:** @astrojs/react v4.4.2 (for interactive islands only)
- **Smooth Scrolling:** Lenis v1.3.30 (respects prefers-reduced-motion)
- **Fonts:** Self-hosted via @fontsource (Fraunces, Inter, JetBrains Mono)
- **Deployment:** Cloudflare Pages (@astrojs/cloudflare v12.6.13)
- **SEO:** @astrojs/sitemap (auto-generated sitemap)
- **TypeScript:** Strict mode enabled
- **Utilities:** clsx + tailwind-merge

---

## Design Tokens

All design tokens are in `tailwind.config.js` and `src/styles/global.css`.

### Theme System

The site supports **dark mode** (default) and **light mode** via CSS custom properties.

**Dark mode (default):**
```css
--bg: #0A0A0A              /* deepest black */
--bg-raised: #141414       /* cards, panels */
--bg-subtle: #1C1C1C       /* hover states */
--text: #E5E5E5            /* primary text */
--text-muted: #8A8A8A      /* secondary text */
--text-inverse: #0A0A0A    /* text on light backgrounds */
--border: rgba(255, 255, 255, 0.10)
--border-strong: rgba(255, 255, 255, 0.25)
--border-subtle: rgba(255, 255, 255, 0.05)
--accent-ink: #C5A059      /* brass (passes AA on dark) */
```

**Light mode (via `html.light` class):**
```css
--bg: #F5F5F0              /* cream */
--bg-raised: #FFFFFF       /* white */
--bg-subtle: #EAEAE5       /* subtle gray */
--text: #1A1A1A            /* near-black */
--text-muted: #6B6B6B      /* gray */
--text-inverse: #F5F5F0    /* cream */
--border: rgba(0, 0, 0, 0.10)
--border-strong: rgba(0, 0, 0, 0.25)
--border-subtle: rgba(0, 0, 0, 0.05)
--accent-ink: #9A7D42      /* darkened brass (passes AA on light) */
```

**Usage:** `bg-bg`, `text-text`, `border-border`, `text-accent-ink`, etc.

### Accent Colors

```javascript
// Bright brass (fills, borders, icons)
accent: '#C5A059'
accent-hover: '#D4B06A'
accent-muted: '#8A7340'

// Theme-aware brass (text, links — WCAG AA compliant)
accent-ink: 'var(--accent-ink)'  // #C5A059 dark, #9A7D42 light
```

### Typography

**Font Families:**
- `font-display` - Fraunces (editorial serif for headlines)
- `font-sans` - Inter (body text, UI)
- `font-mono` - JetBrains Mono (code, labels, technical)

**Font Sizes:**
```javascript
// Display scale (fluid with clamp)
display-xl: clamp(3.5rem, 8vw, 7rem)    // hero headlines
display-lg: clamp(2.5rem, 5vw, 4.5rem)  // section headlines
display-md: clamp(1.75rem, 3vw, 2.75rem) // subheadlines

// UI scale
ui-lg: 1.125rem (18px)    // lead paragraphs
ui-base: 1rem (16px)      // body text
ui-sm: 0.875rem (14px)    // small text
ui-xs: 0.75rem (12px)     // captions, nav links
label: 0.6875rem (11px)   // uppercase labels
```

### Spacing

Extended spacing for generous whitespace:
```javascript
18: 4.5rem (72px)
22: 5.5rem (88px)
26: 6.5rem (104px)
30: 7.5rem (120px)
34: 8.5rem (136px)
38: 9.5rem (152px)
section: clamp(6rem, 12vh, 10rem)  // standard section padding
```

### Animations

```javascript
fade-in: 700ms fade from opacity 0 to 1
fade-up: 700ms fade + 16px upward slide

// Motion tokens
museum: cubic-bezier(0.22, 1, 0.36, 1)  // ease-out
museum-in: cubic-bezier(0.64, 0, 0.08, 1)  // ease-in

// Durations
slow: 700ms
museum: 500ms
fast: 200ms
```

---

## Components

### React Islands (8 components)

Interactive components with client-side JavaScript.

| Component | File | Directive | Size (gz) |
|-----------|------|-----------|-----------|
| Hero | `interactive/Hero.tsx` | `client:load` | 1.2 KB |
| VideoPlayer | `interactive/VideoPlayer.tsx` | `client:visible` | (shared) |
| SmoothScroll | `interactive/SmoothScroll.tsx` | `client:load` | 6.5 KB |
| MobileMenuToggle | `interactive/MobileMenuToggle.tsx` | `client:load` | 649 B |
| ThemeToggle | `interactive/ThemeToggle.tsx` | `client:load` | 690 B |
| FilterBar | `interactive/FilterBar.tsx` | `client:load` | 980 B |
| FeaturedProjects | `interactive/FeaturedProjects.tsx` | `client:load` | 1.1 KB |
| ContactForm | `interactive/ContactForm.tsx` | `client:load` | 880 B |

**Total JavaScript:** ~82 KB gzipped

### Key UI Components

| Component | File | Purpose |
|-----------|------|---------|
| Navigation | `ui/Navigation.astro` | Fixed header with theme toggle, language switcher, CTA |
| Footer | `ui/Footer.astro` | Site footer with privacy link |
| FilterBar | `ui/FilterBar.astro` | URL-synced category filter for work page |
| FeaturedProjects | `ui/FeaturedProjects.astro` | Horizontal carousel with navigation arrows |
| Showreel | `ui/Showreel.astro` | Video/poster showcase section |
| StudioStrip | `ui/StudioStrip.astro` | Mini about section linking to full studio page |
| ThemeToggle | `ui/ThemeToggle.astro` | Dark/light mode toggle wrapper |

---

## Pages

### Homepage (`/`)

**File:** `src/pages/index.astro`

**Sections:**
1. Hero (scroll-animated, "we" voice)
2. Showreel (video/poster showcase)
3. CapabilitiesGrid (6 visual cards)
4. FeaturedProjects (horizontal carousel with arrows)
5. ProcessSection (4 steps)
6. StatsSection (4 metrics)
7. StudioStrip (mini about section)
8. CTASection
9. Footer

### Work Index (`/work`)

**File:** `src/pages/work/index.astro`

**Features:**
- URL-synced category filtering via FilterBar
- Categories: "01 — Playgrounds", "02 — Living Worlds", etc.
- Shareable filtered views (back button works)
- Responsive grid of project cards
- Sorted by `order` field

### Case Study (`/work/[slug]`)

**File:** `src/pages/work/[slug].astro`

**Features:**
- Dynamic routing from content collections
- Hero, image, stats, markdown content
- Context strip (client, venue, city, year, run duration)
- Challenge/Solution/Outcome sections
- Reliability section ("What could have failed and how we prevented it")
- Credits section (team member recognition)

### Services (`/services`)

**File:** `src/pages/services.astro`

**Features:**
- 5 detailed service categories
- Tech stack for each service
- CTA buttons

### About (`/about`)

**File:** `src/pages/about.astro`

**Sections:**
- Introduction (studio manifesto)
- Background
- Philosophy (3 principles)
- Approach
- CTA

### Contact (`/contact`)

**File:** `src/pages/contact.astro`

**Features:**
- Contact info (email, location, social)
- Qualifying form with lead capture fields:
  - Name, email, message (required)
  - Project type (6 options matching service categories)
  - Timeline (4 options: urgent to flexible)
  - Budget range (5 options in MXN)
  - Privacy consent checkbox (required)
- React form with mailto: fallback
- 2-column layout (desktop)

### Privacy (`/privacidad`)

**File:** `src/pages/privacidad.astro`

**Features:**
- Privacy policy page
- Bilingual (ES: `/privacidad`, EN: `/en/privacy`)
- Linked from footer

### 404 (`/404`)

**File:** `src/pages/404.astro`

**Features:**
- Error message
- "Back to Home" button
- Includes Navigation and Footer

---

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
| `/services` | `/en/services` |
| `/contact` | `/en/contact` |
| `/privacidad` | `/en/privacy` |

Configured in `astro.config.mjs` with `prefixDefaultLocale: false`.

### Content collections

Two collections with identical schemas:
- `projects` → `src/content/projects/` (Spanish)
- `projectsEn` → `src/content/projectsEn/` (English)

Pages select the collection based on locale. Untranslated projects are skipped (not fallback).

### Project schema

**File:** `src/content/config.ts`

**Fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | ✅ | Project title |
| `category` | string | ✅ | Category label (e.g., "01 — Playgrounds") |
| `description` | string | ✅ | Short description |
| `image` | string | ✅ | Hero image URL |
| `techStack` | string[] | ✅ | Array of technologies used |
| `client` | string | ❌ | Client name |
| `venue` | string | ❌ | Installation venue |
| `city` | string | ❌ | City location |
| `year` | number | ✅ | Project year |
| `runDuration` | string | ❌ | How long the installation ran |
| `stats` | array | ❌ | Array of `{value, label}` objects |
| `challenge` | string | ❌ | Project challenge description |
| `solution` | string | ❌ | Solution description |
| `outcome` | string | ❌ | Outcome description |
| `reliability` | string | ❌ | "What could have failed and how we prevented it" |
| `credits` | array | ❌ | Array of `{name, role}` objects |
| `order` | number | ✅ | Sort order (default: 999) |
| `featured` | boolean | ✅ | Show in featured projects (default: false) |

### Language switcher

`LanguageSwitcher.astro` — appears in both desktop nav and mobile menu. Computes the alternate URL preserving the current path.

### Adding a new string

1. Add the key to `src/i18n/es.ts` with Spanish text
2. Add the same key to `src/i18n/en.ts` with English text (TypeScript will enforce it)
3. Use `t(locale, 'your.key')` in the component

---

## Theme System

### Mechanism

- **CSS variables** in `:root` (dark) and `html.light` (light)
- **Toggle:** `ThemeToggle` React island (sun/moon icons)
- **Persistence:** `localStorage` key `theme`
- **Flash prevention:** Blocking `<script is:inline>` in `<head>`
- **OS preference:** Falls back to `prefers-color-scheme`

### Usage

All color tokens use CSS variables:
```astro
<div class="bg-bg text-text border-border">
  <!-- Automatically adapts to theme -->
</div>
```

For accent text/links (WCAG AA compliant):
```astro
<a class="text-accent-ink hover:text-accent-hover">
  <!-- Uses theme-aware brass color -->
</a>
```

---

## SEO & Metadata

### BaseLayout Features

**File:** `src/layouts/BaseLayout.astro`

- Self-hosted fonts via @fontsource
- JSON-LD structured data (Organization, Person, WebSite, WebPage)
- Open Graph meta tags
- Twitter Card meta tags
- Canonical URLs
- Hreflang tags (es, en, x-default)
- Theme toggle (blocking script)
- Navigation scroll state tracking

### Sitemap

Auto-generated via `@astrojs/sitemap`:
- `dist/sitemap-index.xml`
- Includes all pages in both languages
- Excludes drafts (when implemented)

### robots.txt

**File:** `public/robots.txt`

```
User-agent: *
Allow: /

Sitemap: https://mystudio.com/sitemap-index.xml
```

---

## Performance

- **Static generation:** All pages pre-rendered at build time
- **Self-hosted fonts:** No external CDN requests (656 KB total)
- **Lazy loading:** Images use `loading="lazy"`
- **Optimized CSS:** Tailwind purges unused styles
- **Smooth scrolling:** Lenis library (~22 KB, respects reduced motion)
- **Total JS:** ~82 KB gzipped (over 50 KB target, but functional)

---

## Accessibility

- Semantic HTML throughout
- ARIA attributes where needed
- Keyboard navigation support
- Focus states (brass ring)
- Reduced motion support (Lenis, animations)
- WCAG AA contrast (all text/background pairs)
- Screen reader friendly
- Theme-aware accent colors

---

## Browser Support

Modern browsers with support for:
- CSS Grid
- Flexbox
- CSS Custom Properties
- CSS Clamp
- CSS Scroll Snap
- Intersection Observer

---

## Deployment

### Cloudflare Pages

**Build command:** `npm run build`  
**Output directory:** `dist`  
**Environment variables:** None required (for static build)

**Headers:** Configured in `public/_headers`
- Security headers (X-Frame-Options, etc.)
- Asset caching (1 year, immutable)

### Preview Locally

```bash
npm run build
cd dist
python3 -m http.server 4322
# Visit http://localhost:4322
```

---

## Troubleshooting

### Dev server won't start

```bash
# Kill existing processes
pkill -f "astro dev"

# Clear cache
rm -rf node_modules/.vite

# Restart
npm run dev
```

### Build fails

```bash
# Check for TypeScript errors
npx tsc --noEmit

# Check for missing imports
npm run build 2>&1 | grep "Error"
```

### React component not hydrating

- Ensure `client:load` or `client:visible` directive is present
- Check browser console for errors
- Verify component is in `src/components/interactive/`

---

## File Naming Conventions

- **Components:** PascalCase (`MyComponent.astro`)
- **Pages:** kebab-case (`my-page.astro`)
- **Content:** kebab-case (`my-project.md`)
- **Utilities:** camelCase (`utils.ts`)

---

## Import Paths

Use `@/` alias for imports:

```astro
---
import Component from '@/components/ui/Component.astro';
import { cn } from '@/lib/utils';
---
```

---

## Current Status

**Phase 0 — Audit:** ✅ Complete  
**Phase 1 — Design System:** ✅ Complete (theme, scrollbars, nav, voice change)  
**Phase 3 — Core Pages:** ✅ Complete (home, work, services, about, contact, privacy, 404)  
**SEO:** ✅ Complete (sitemap, robots.txt, JSON-LD, OG tags)  
**Performance:** ⚠️ Self-hosted fonts, reduced motion support  

**Recent Improvements (December 9, 2026):**
- ✅ Contact form qualifying fields (project type, timeline, budget, privacy consent)
- ✅ Case study template improvements (context strip, reliability section, credits)
- ✅ Homepage cleanup (TODO markers for CapabilitiesGrid and StatsSection)
- ✅ Project schema extended (+5 fields: venue, city, runDuration, reliability, credits)
- ✅ i18n keys expanded (+30 keys ES/EN)

**Next Steps:**
- Work page filters (URL-synced) ✅
- Featured projects carousel arrows ✅
- Form backend (Cloudflare Function)
- Advanced SEO (OG images per project)
- Content model v2 (draft system, products collection)

---

## Support

For questions about the design system:
- Check component files for prop documentation
- Review `tailwind.config.js` for design tokens
- Review `src/styles/global.css` for theme variables
- Inspect existing pages for usage patterns

---

**Document Version:** 2.1  
**Project Status:** MVP complete — ready for content  
**Last Updated:** December 9, 2026
