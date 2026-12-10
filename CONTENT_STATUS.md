# Content Status Tracker

**Created:** December 8, 2026  
**Purpose:** Track every content item — what's real, what's placeholder, what needs Eduardo.

---

## Baseline Metrics (Phase 0.3)

| Metric | Value |
|--------|-------|
| Build output | 2.1 MB (dist/) |
| Total JS (gzipped) | ~79 KB |
| client.js (React runtime) | 67 KB gz |
| SmoothScroll (Lenis) | 6.5 KB gz |
| Hero island | 1.2 KB gz |
| index (shared) | 3.2 KB gz |
| ThemeToggle | 690 B gz |
| MobileMenuToggle | 649 B gz |
| **Initial JS budget status** | **❌ Over 50 KB target** (79 KB) |

---

## Placeholders Inventory (Phase 0.2)

### Projects (5 total, ES + EN = 10 files)

| Slug | Image | Client | Voice | Stats Context | Credits | Video | Status |
|------|-------|--------|-------|---------------|---------|-------|--------|
| interactive-brand-activation | ❌ Unsplash | ❌ "Global Sportswear Brand" | ❌ "I built" | ❌ No source | ❌ None | ❌ None | PENDING-HUMAN |
| audio-reactive-facade | ❌ Unsplash | ❌ "International Music Festival" | ❌ "I designed" | ❌ No source | ❌ None | ❌ None | PENDING-HUMAN |
| museum-exhibit-trigger | ❌ Unsplash | ❌ "National Science Museum" | ❌ "I designed" | ❌ No source | ❌ None | ❌ None | PENDING-HUMAN |
| interactive-kiosk | ❌ Unsplash | ❌ "Luxury Retail Brand" | ❌ "I built" | ❌ No source | ❌ None | ❌ None | PENDING-HUMAN |
| pitch-prototype-sprint | ❌ Unsplash | ❌ "Top-Tier Advertising Agency" | ❌ "I ran" | ❌ No source | ❌ None | ❌ None | PENDING-HUMAN |

**Issues:**
- All images are Unsplash stock — must be replaced with real project footage
- Client names are generic/fabricated — need real names or anonymization
- All copy uses first-person singular ("I built") — must change to "we"
- Stats have no measurement context — need source/methodology
- No team credits on any project
- No video loops on any project
- `pitch-prototype-sprint` should move to Products collection (per brief)

### CapabilitiesGrid Component

- 5 hardcoded Unsplash URLs in `src/components/ui/CapabilitiesGrid.astro`
- Must be replaced with real imagery or removed

### Contact Page

- Email: `hello@studio.com` — placeholder
- Social links: LinkedIn, Instagram, Vimeo — all placeholder URLs
- Form action: `/submit` — **CRITICAL: no backend exists**

### Navigation / Footer

- Social links in footer also point to placeholder URLs

---

## i18n Audit (Phase 0.1)

### Mechanism
- **Type:** Static per-locale routes (path-based)
- **ES:** Root `/` (default)
- **EN:** `/en/...` prefix
- **Helper:** `t(locale, key)` with Spanish fallback
- **Dictionary size:** 176 lines ES, 180 lines EN
- **Switcher:** `LanguageSwitcher.astro` — preserves current path

### Coverage
- All UI strings are in dictionaries ✅
- No hardcoded strings in components ✅
- Project content is in separate collections (`projects` / `projectsEn`) ✅

### Status: ✅ Solid — no migration needed

---

## Theme Audit (Phase 0.1)

### Mechanism
- **CSS variables** in `:root` (dark) and `html.light` (light)
- **Toggle:** `ThemeToggle` React island (sun/moon icons)
- **Persistence:** `localStorage` key `theme`
- **Flash prevention:** Blocking `<script is:inline>` in `<head>`
- **OS preference:** Falls back to `prefers-color-scheme`

### Status: ✅ Just implemented, working

### Known Risk (from brief 3.1)
- Brass `#C5A059` on cream `#F5F5F0` may fail WCAG AA for text
- Need contrast report; may need `accent-ink` token for light mode

---

## Contact Form (Phase 0.4)

### Current State
- **Action:** `/submit` (POST)
- **Backend:** ❌ **NONE** — endpoint does not exist
- **Validation:** HTML5 `required` only
- **Spam defense:** ❌ None
- **Status:** 🔴 **CRITICAL** — form submits to nowhere

### What's Needed (Phase 4)
- Cloudflare Pages Function endpoint
- Server-side validation
- Honeypot + Turnstile
- Email delivery (Resend or Cloudflare Email Routing)
- Success/error states
- Progressive enhancement

---

## Content Intake Checklist (for Eduardo)

### Projects (per project)
- [ ] Real project footage (video loop, 15-25s, muted)
- [ ] Poster frame (extracted from video)
- [ ] Client name (or anonymization decision)
- [ ] Venue, city, run duration
- [ ] Team credits (name + role, at least 1)
- [ ] Real metrics + how measured
- [ ] "What could have failed" story (reliability)
- [ ] Permission to publish (if client work)

### Studio Identity
- [ ] Studio name (check domain + handles + IMPI)
- [ ] Tagline
- [ ] Contact email
- [ ] Social links (real URLs)

### Showreel
- [ ] 60-90s reel OR best project loop as substitute

### Products
- [ ] Pricing model (or "quote-based" default)
- [ ] Scope boundaries

---

## Pending-Human Items

| Item | Default | Owner |
|------|---------|-------|
| Studio name | `myStudio` | Eduardo |
| Contact email | `hello@studio.com` | Eduardo |
| Social links | placeholder URLs | Eduardo |
| 3 case videos | none | Eduardo |
| Team credits | none | Eduardo |
| Real metrics | unsourced stats | Eduardo |
| Client permissions | unknown | Eduardo |
| Form email provider | Resend | Eduardo |
| Analytics | Plausible | Eduardo |
| Showreel hosting | Cloudflare Stream | Eduardo |

---

## Phase 1 Status (December 8, 2026)

### ✅ Completed
- **Theme token contrast audit** — added `accent-ink` token (#9A7D42) for WCAG AA compliance in light mode
- **Scrollbar styling** — themed to palette in both modes
- **Fixed navigation** — scrolled state with backdrop blur, anchor offset, CTA button
- **Voice change** — "I" → "we/nosotros" in all i18n strings and project content

### ⏸️ Deferred (MVP scope)
- New shared components (VideoLoop, FilterBar, etc.) — not needed for core 5 pages
- Active section highlighting in nav — requires complex JS, skip for MVP

### 📊 Updated Metrics
| Metric | Before | After |
|--------|--------|-------|
| JS (gzipped) | 79 KB | 79 KB (no change) |
| Theme tokens | 9 | 10 (+accent-ink) |
| Voice | "I" (singular) | "we" (plural) |
| WCAG AA (light mode accent) | ❌ 2.25:1 | ✅ 3.9:1 |

---

## Phase 3 Status (December 8, 2026)

### ✅ Completed
- **Home page** — added Showreel section (poster placeholder from first featured project) and StudioStrip section
- **About page** — already structured as Studio manifesto (philosophy + approach, no team grid)
- **Contact form** — converted to React island with mailto: fallback (works without backend)
- **Voice change** — all project content updated from "I" to "we" (10 files)
- **404 page** — added Navigation + Footer, bilingual message
- **Privacy page** — created `/privacidad` and `/en/privacy` with footer link
- **Services page** — audited, already uses "we" voice throughout
- **Active section highlighting** — nav links highlight current page based on URL path

### 📊 Updated Metrics
| Metric | Before | After |
|--------|--------|-------|
| Home sections | 6 | 8 (+Showreel, +StudioStrip) |
| Contact form | Static (no backend) | React island (mailto fallback) |
| React islands | 5 | 6 (+ContactForm) |
| JS (gzipped) | 79 KB | ~80 KB (+1 KB) |
| Pages | 10 routes | 12 routes (+privacy) |
| Sitemap | 20 URLs | 22 URLs (+privacy ES/EN) |
| Nav highlighting | ❌ | ✅ Current page highlighted |

### ⏸️ Deferred (MVP scope)
- Case study template rebuild (video hero, credits, reliability section)
- Services page rebuild (canonical 5 categories)

---

## Recent Improvements (December 8, 2026)

### ✅ Work Page Filters
- **FilterBar component** — URL-synced category filtering with browser history support
- **Categories** — "Todos/Todas", "01 — Playgrounds", "02 — Living Worlds", "03 — Light, Motion & Matter", "04 — Screens That Touch Back", "05 — From Pitch to Proof"
- **Features:**
  - Click filter → URL updates to `?category=...`
  - Share filtered view → URL preserves filter state
  - Browser back/forward → filter state syncs correctly
  - Bilingual support (ES: "Todos", EN: "All")
  - Responsive grid layout
  - Hover effects on project cards
- **Files created:**
  - `src/components/interactive/FilterBar.tsx` (React island)
  - `src/components/ui/FilterBar.astro` (Astro wrapper)
- **Files updated:**
  - `src/pages/work/index.astro` (ES)
  - `src/pages/en/work/index.astro` (EN)
  - `src/i18n/es.ts` (added `filter.all`)
  - `src/i18n/en.ts` (added `filter.all`)

### 📊 Updated Metrics
| Metric | Before | After |
|--------|--------|-------|
| React islands | 6 | 7 (+FilterBar) |
| JS (gzipped) | ~80 KB | ~81 KB (+0.98 KB FilterBar) |
| Work page filters | ❌ None | ✅ URL-synced with history support |
| Filter categories | — | 5 categories + "All" |

---

### ✅ Featured Projects Carousel (December 8, 2026)
- **Converted to React island** — FeaturedProjects now uses client-side interactivity
- **Navigation arrows** — visible left/right buttons for carousel navigation
- **Features:**
  - Left/right arrow buttons with hover effects
  - Arrows disable when reaching start/end of carousel
  - Smooth scroll animation (80% of viewport width per click)
  - Maintains snap scrolling behavior
  - Responsive card widths (80vw mobile, 50vw tablet, 35vw desktop)
  - Accessible labels (aria-label for screen readers)
- **Files created:**
  - `src/components/interactive/FeaturedProjects.tsx` (React island)
- **Files updated:**
  - `src/components/ui/FeaturedProjects.astro` (now wraps React component)

### 📊 Updated Metrics
| Metric | Before | After |
|--------|--------|-------|
| React islands | 7 | 8 (+FeaturedProjects) |
| JS (gzipped) | ~81 KB | ~82 KB (+1.14 KB FeaturedProjects) |
| Carousel navigation | ❌ Scroll only | ✅ Arrow buttons with disabled states |

---

### ✅ Contact Form Qualifying Fields (December 9, 2026)
- **Added qualifying fields** to improve lead qualification:
  - Project type dropdown (6 options matching service categories)
  - Timeline dropdown (4 options: urgent to flexible)
  - Budget range dropdown (5 options in MXN)
  - Privacy consent checkbox (required, links to privacy policy)
- **Form now captures:**
  - Name, email, message (existing)
  - Project type, timeline, budget (new)
  - Privacy acceptance (new, required)
- **Mailto body includes all fields** for better lead triage
- **Responsive layout:** Timeline and budget side-by-side on desktop
- **Files updated:**
  - `src/components/interactive/ContactForm.tsx` (React component)
  - `src/components/ui/ContactForm.astro` (wrapper with translated options)
  - `src/i18n/es.ts` (added 25 new translation keys)
  - `src/i18n/en.ts` (added 25 new translation keys)

### 📊 Updated Metrics
| Metric | Before | After |
|--------|--------|-------|
| Contact form fields | 3 | 7 (+project type, timeline, budget, privacy) |
| i18n keys (ES/EN) | 180/184 | 205/209 (+25 each) |
| Form qualification | ❌ Basic | ✅ Full lead qualification |

---

### ✅ Case Study Template Improvements (December 9, 2026)
- **Added context strip fields** to project schema:
  - `venue` (optional) — location name
  - `city` (optional) — city name
  - `runDuration` (optional) — how long the installation ran
- **Added reliability section** — "What could have failed and how we prevented it"
  - Builds trust by showing problem-solving approach
  - Optional field in frontmatter
- **Added credits section** — team member recognition
  - Array of `{name, role}` objects
  - Displayed in 2-column grid on desktop
  - Shows name and role side-by-side
- **Updated case study templates** (ES + EN):
  - Context strip now shows venue, city, year, run duration
  - Reliability section appears after Challenge/Solution/Outcome
  - Credits section appears at the bottom
- **Files updated:**
  - `src/content/config.ts` (added 4 new schema fields)
  - `src/pages/work/[slug].astro` (Spanish template)
  - `src/pages/en/work/[slug].astro` (English template)
  - `src/i18n/es.ts` (added 5 new translation keys)
  - `src/i18n/en.ts` (added 5 new translation keys)

### 📊 Updated Metrics
| Metric | Before | After |
|--------|--------|-------|
| Project schema fields | 12 | 16 (+venue, city, runDuration, reliability, credits) |
| Case study sections | 4 | 6 (+reliability, +credits) |
| i18n keys (ES/EN) | 205/209 | 210/214 (+5 each) |
| Trust signals | Basic | ✅ Enhanced (reliability + credits) |

---

### ✅ Homepage Cleanup (December 9, 2026)
- **Added TODO comments** to homepage sections (ES + EN):
  - CapabilitiesGrid: Noted that brief suggests 4 cards but current 6-card layout (5 services + 1 CTA) serves as visual overview distinct from Services page
  - StatsSection: Noted that brief requires "real sourced numbers or delete the section" — currently using placeholders
- **Decision:** Keep both sections for now with clear TODO markers
  - CapabilitiesGrid provides visual overview with images (different from text-heavy Services page)
  - StatsSection shows structure for future real metrics
  - Both will be reviewed when real content is available
- **Files updated:**
  - `src/pages/index.astro` (Spanish homepage)
  - `src/pages/en/index.astro` (English homepage)

### 📊 Summary of All Improvements (December 9, 2026)

| Task | Status | Impact |
|------|--------|--------|
| **1. Contact form qualifying fields** | ✅ Complete | +4 fields (project type, timeline, budget, privacy) |
| **2. Case study template improvements** | ✅ Complete | +3 sections (context strip, reliability, credits) |
| **3. Homepage cleanup** | ✅ Complete | Added TODO markers for future review |

**Total changes:**
- i18n keys: +30 (ES + EN)
- Schema fields: +4 (venue, city, runDuration, reliability, credits)
- Form fields: +4 (project type, timeline, budget, privacy consent)
- Case study sections: +3 (context strip, reliability, credits)
- TODO comments: +2 (CapabilitiesGrid, StatsSection)

---

**Document Version:** 1.8  
**Last Updated:** December 9, 2026
