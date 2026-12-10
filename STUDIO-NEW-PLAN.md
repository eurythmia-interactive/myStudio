Here is the complete, hand-off-ready brief. Save it as `STUDIO_V2_BRIEF.md` in the repo root and point OpenCode at it.

---

# STUDIO SITE v2 — IMPLEMENTATION BRIEF FOR OPENCODE

**Repo:** `myStudio` (Astro 5 + Tailwind 3 + React islands + Cloudflare Pages).
**Source of truth for current state:** `PROJECT_REFERENCE.md`. Note it is outdated in two ways: an **ES/EN language menu (Spanish default)** and a **light/dark theme** have since been implemented. Audit what exists; do not rebuild it.
**Mission:** every page must answer one hidden buyer question — *"Can I trust this team with my opening night?"*
**Working method:** execute phases in order, task by task. Each task lists Acceptance Criteria (AC). After every phase: run `npm run build` and `npx tsc --noEmit`, preview the production build, test the affected pages in **both languages × both themes × mobile (390px) and desktop (1440px)**, fix everything found, then commit (`phase-N: summary`). Never mark a task done without verifying it. Never claim a check you did not run.

## 0. NON-NEGOTIABLE RULES

1. **Voice = "we/nosotros" everywhere.** Audit all copy: the hero currently says "I make spaces respond." Change to ES: *"Hacemos que los espacios respondan."* / EN: *"We make spaces respond."* Services header "What I build" → "Lo que construimos" / "What we build". First person singular survives **only** in Eduardo's founder bio on the Studio page.
2. **Spanish is the source of truth.** All content is authored ES-first, EN is a translation. No hardcoded UI strings in components — everything through the existing translation dictionary.
3. **Restraint.** The existing Hero island is the ONE signature interactive touch. Refine it (theme-aware, pointer-subtle, reduced-motion-safe); do not add decorative islands. New JS only for functional needs (filters, form, player).
4. **Never invent facts.** No fake client names, logos, metrics, testimonials, or team members. Placeholder content is allowed only behind the draft system (Phase 2) and tracked in `CONTENT_STATUS.md`. Published pages must contain zero fabricated claims.
5. **Preserve the architecture:** islands pattern, design tokens, museum easing, Fraunces/Inter/JetBrains Mono, brass accent used sparingly. Extend the system; never fork it.
6. **Budgets:** initial-route JS ≤ 50 KB gzipped; LCP < 2.5s on simulated 4G; CLS < 0.1; hero video loops ≤ 2.5 MB. Both themes must pass WCAG AA contrast, including brass on cream (see 3.1).
7. **Every published project requires:** a video loop + poster, at least one named team credit, and outcome stats with real context — or no stats section at all.

## 1. LOCKED DECISIONS

### 1.1 Canonical taxonomy (single source of truth, used identically in nav, home, services, work filters, and project frontmatter)

| # | Slug | ES (default) | EN | Appears in Work filters | Appears in Services |
|---|---|---|---|---|---|
| 01 | `activaciones` | Activaciones Interactivas | Interactive Activations | ✅ | ✅ |
| 02 | `mundos-inmersivos` | Mundos Inmersivos | Immersive Worlds | ✅ | ✅ |
| 03 | `electronica-luz` | Electrónica y Luz | Electronics & Light | ✅ | ✅ |
| 04 | `software-phygital` | Software Phygital | Phygital Software | ✅ | ✅ |
| 05 | `direccion-tecnica` | Dirección Técnica | Technical Direction | ❌ (service-only) | ✅ |

Keep the existing mono-label style ("01 — Activaciones"). **Delete the 6-card CapabilitiesGrid/5-card ServiceGrid conflict:** one canonical set of five, rendered by one shared component.

### 1.2 Route map

| Route (ES at root) | EN mirror | Action |
|---|---|---|
| `/` | `/en/` | Rebuild section order (4.1) |
| `/trabajo` | `/en/work` | Rebuild with filters; redirect old `/work` |
| `/trabajo/[slug]` | `/en/work/[slug]` | New case-study template; shared slugs across locales |
| `/servicios` | `/en/services` | Rebuild from canonical five; redirect `/services` |
| `/productos` | `/en/products` | **New** |
| `/estudio` | `/en/studio` | **New**; 301-style redirect `/about` → `/estudio` |
| `/proceso` | `/en/process` | **New** (promote ProcessSection to full page) |
| `/como-trabajamos` | `/en/how-we-work` | **New** (commercial trust page) |
| `/journal` | `/en/journal` | **New** (same word both locales) |
| `/contacto` | `/en/contact` | Rebuild form; redirect `/contact` |
| `/privacidad` | `/en/privacy` | **New** (required by form + analytics) |
| `/404` | locale-aware | Add nav/footer, both-language message |

**i18n audit first (task 2.1):** inspect the existing language menu. If it swaps strings client-side on one URL, migrate to **static per-locale routes** (ES at root, EN under `/en/`, identical slugs) — the Journal's SEO goal requires crawlable Spanish and English pages. If it is already path-based with a different convention, keep that convention, adapt this table, and add redirects. The switcher must preserve the current page when toggling.

### 1.3 Human decision register (defaults so you are never blocked; flag each in `CONTENT_STATUS.md` as PENDING-HUMAN)

| Decision | Default until Eduardo decides |
|---|---|
| Studio name + domain | Keep `myStudio` token, but centralize the name/tagline/email/social in **one settings file** so renaming is a one-file change. Candidates to shortlist for him: Umbral, Voltaje, Fósforo, Crisol (he checks domain, handles, IMPI). |
| Form email provider | Resend via Cloudflare env vars; fallback: Cloudflare Email Routing forward |
| Analytics | Plausible (cookieless) |
| Showreel hosting | Cloudflare Stream; fallback: styled unlisted YouTube embed |
| Prices for Products | Show "Cotización según alcance" / "Scoped quote"; never invent numbers |
| Budget ranges (form) | < $100k MXN · $100–300k · $300–800k · $800k+ · Por definir |
| WhatsApp number | Omit the channel until provided |

## 2. PHASE 0 — AUDIT & BASELINE

- **0.1** Document the current i18n mechanism, theme mechanism (persistence, flash-on-load behavior), and dictionary coverage. AC: findings appended to `PROJECT_REFERENCE.md`.
- **0.2** Inventory every placeholder (copy, `example.com` images, "100% Success Rate" stats, `pitch-prototype-sprint.md`). Create **`CONTENT_STATUS.md`**: a table of every content item with columns *type, locale status, draft/published, what's missing, owner (Eduardo/agent)*. AC: every seeded item is listed.
- **0.3** Record baseline: build output, JS weight per route, Lighthouse mobile scores. AC: numbers saved in `CONTENT_STATUS.md` for later comparison.
- **0.4** Verify the contact form's current submission destination. AC: documented; if none, marked CRITICAL.

## 3. PHASE 1 — DESIGN SYSTEM EXTENSION

- **3.1 Theme token audit.** Test every text/background pairing in both themes. Known risk: brass `#C5A059` on cream `#F5F5F0` fails AA for text. Add a light-mode `accent-ink` token (darkened brass) for accent-colored text and links; keep bright brass for fills/borders where contrast permits. AC: contrast report, all pairs ≥ 4.5:1 (≥ 3:1 for large display text).
- **3.2 Theme/locale flash prevention.** Theme must resolve before first paint; no flash of wrong theme on load. AC: verified on throttled reload.
- **3.3 New shared components** (Astro, zero JS unless noted): VideoLoop (muted autoplay, poster, reduced-motion fallback to poster), ShowreelPlayer (click-to-play with sound, React island, lazy), CreditsList (name + role), LogoWall (with graceful **text-only fallback** — no fake logos), FilterBar (small island, URL-synced), ProductCard, TeamGrid (supports role-only network cards), ProcessTimeline, JournalCard, form Select/Textarea/Checkbox matching the existing Input atom, EmptyState, Breadcrumbs. AC: each renders correctly in 4 combinations (ES/EN × light/dark) and mobile.
- **3.4 Scrollbars** styled to the palette in both themes (track/thumb/hover), not browser default. Focus rings: brass in dark, `accent-ink` in light.
- **3.5 Fixed navigation:** stays fixed on scroll with a scrolled state; active-section highlighting; anchor jumps land below nav height; mobile menu includes language + theme controls; persistent CTA "Iniciar un proyecto". AC: keyboard-navigable, no overlap at 390px.

## 4. PHASE 2 — CONTENT MODEL

- **4.1 Projects collection v2.** Extend the schema (keep existing fields working):

| Field | Required for publish | Notes |
|---|---|---|
| title, description, category (enum of 4), year, order, featured | ✅ | category validated against taxonomy |
| heroVideo + heroPoster | ✅ | local assets, not external URLs |
| client **or** confidentialLabel | ✅ | e.g. "Marca global de bebidas" for NDA work |
| venue, city, runDuration | recommended | context strip |
| credits: array of {name, role} | ✅ ≥ 1 | proves the hire-and-supervise muscle |
| stats: array of {value, label, context} | optional | context = source/measurement; no context → not rendered |
| challenge, build, outcome, reliability | ✅ | reliability = "what could have failed and how we prevented it" |
| gallery, techStack, relatedProducts, relatedPosts | optional | cross-linking |
| draft | defaults true | excluded from production builds, sitemap, feeds |

- **4.2 Locale file convention:** `slug.es.md` + `slug.en.md` per project; media in `src/assets/projects/[slug]/`. Missing EN translation → EN page falls back to ES content with a visible "Traducción pendiente" notice **only in dev**; production EN builds exclude untranslated items. AC: parity report generated at build.
- **4.3 New collections:** `products` (name, tagline, type: sprint/plan/kit, problem, includes[], deliverables[], timeline, priceModel, faq[], relatedProjects, draft, locale), `journal` (title, description, date, updated, tags, heroImage, draft, locale), `team` (name, role, type: founder/core/network, bio, links, photo, locale), `settings` (studio identity, contact, form enums, social). AC: schemas validated, drafts excluded everywhere.
- **4.4 Migrate `pitch-prototype-sprint.md`** out of projects into products as the Pitch Prototyping Sprint entry. AC: no offer lives in the work collection.
- **4.5 Templates directory** at repo root (`content-templates/`, outside collections so it never builds): one archetype per category with every field present and inline authoring comments. AC: copying a template and filling it produces a valid entry.

## 5. PHASE 3 — PAGES (build in this order; each page ships in ES + EN, both themes)

- **5.1 Home.** Section order: Hero (new "we" line + subline naming the four categories) → **Showreel** (60–90s, poster-first; if no real reel exists yet, render the best real project loop instead — never a fake reel) → 4 solution cards → Featured work (max 4) → Process strip (5 steps, links to `/proceso`) → Studio strip (founder + network line, links to `/estudio`) → LogoWall (text fallback) → CTA. **StatsSection: real sourced numbers or delete the section.** AC: a visitor sees moving evidence within the first viewport-and-a-half on mobile.
- **5.2 Work index.** FilterBar with the 4 categories + "Todos", counts per filter, state synced to URL query (shareable, back-button safe), designed empty state, cards with poster + muted loop on hover (desktop) / tap-to-play (mobile). AC: filtering works without full reload; no layout shift.
- **5.3 Case study template.** Order: VideoLoop hero → context strip (client/confidential label, venue, year, run duration) → Challenge → Build → Outcome metrics with context → **Reliability section** ("Qué pudo fallar y cómo lo prevenimos") → gallery → **CreditsList** → tech stack → related product/post → next project → CTA. AC: video lazy-loads, poster shows when autoplay is blocked, credits render on every published case.
- **5.4 Services.** Five blocks in canonical order; each: buyer problem → pitch → deliverables list → stack badges → link to a real related case → CTA. Technical Direction positioned distinctly: feasibility studies, show control, rescue missions, pitch support. AC: one taxonomy everywhere; no orphan capability cards.
- **5.5 Products.** Three groups: **Pitch Prototyping Sprint** (fixed scope, 1–2 weeks, working demo for agency RFPs), **Exhibit Care** (maintenance/SLA plans for museums, recurring), **Kits** (three entries: interactive photo-moment wall, ESP32/WLED show-control package, kiosk CMS — "build once, deploy many"). Each: problem, what's included, deliverables, timeline, price model (quote-based until human input), FAQ, CTA. AC: a buyer can distinguish "hire us for a project" from "buy a productized offer" in one scan.
- **5.6 Studio.** Founder bio (Eduardo Meléndez, Creative Director — the only "I" on the site) + photo, core team grid, **specialist network as role cards** (fabrication, 3D/motion, frontend, electronics techs, on-site production) without invented names, and a "how we scale per project" narrative. Link slot to his personal site (PENDING-HUMAN URL). AC: reads as a led network, not a fake headcount.
- **5.7 Process.** Five stages — discovery → prototype → fabrication → deployment → maintenance — each with deliverables, client involvement, and **visible QA/reliability rituals** (bench testing, burn-in, on-site rehearsal, failover plans). AC: the page answers "what happens after opening night".
- **5.8 Cómo trabajamos.** Commercial trust: facturación/CFDI, contracts & IP clauses, on-site safety, maintenance SLAs, communication cadence, response-time promise. Linked from footer, Studio, Process, Contact. AC: no legalese invented — structure with PENDING-HUMAN marks where terms need Eduardo's input, page ships only when confirmed.
- **5.9 Contact.** Qualifying form: name, company, email, project type (5 categories + "No estoy seguro"), timeline (< 1 mes / 1–3 / 3–6 / explorando), budget range (register defaults), message, privacy consent checkbox linking `/privacidad`. AC per Phase 4 backend below; alt channel: direct email always visible; response promise "Respondemos en 48 h hábiles".
- **5.10 Journal.** Index with tag filtering; post layout with reading time, share links, related projects. Seed **three draft briefs** (agent drafts structure + copy, marked draft for Eduardo's review): ES "Cuánto cuesta una instalación interactiva en México" / EN counterpart; ES "Videomapping en tiempo real vs. pre-renderizado"; ES "Cómo mantener exhibiciones de museo funcionando 8 horas al día". AC: ES keyword targets in titles/slugs/meta; internal links to services and cases.
- **5.11 404 + Privacidad.** 404 gets nav/footer and bilingual message. Privacy page covers form data + cookieless analytics. AC: both routes in sitemap logic (privacy yes, 404 no).

## 6. PHASE 4 — FORM BACKEND & LEAD OPS

- **6.1** Cloudflare Pages Function endpoint receiving the form; server-side validation of all fields and enums.
- **6.2** Spam defense: honeypot + Cloudflare Turnstile. AC: test submission passes; honeypot submission silently drops.
- **6.3** Delivery via provider (register default) using env vars; lead email includes all qualifying fields formatted for triage. AC: **real end-to-end test** — submit in ES and EN, confirm arrival.
- **6.4** States: inline validation errors (localized), submitting, success (with response promise), failure (shows direct email fallback — never a dead end). Progressive enhancement: form must not be a blank page without JS.
- **6.5** Document env var setup in `PROJECT_REFERENCE.md`. AC: another developer can configure delivery from the doc alone.

## 7. PHASE 5 — MEDIA & PERFORMANCE

- **7.1 Video pipeline conventions** (document in `AUTHORING.md`): hero loops 15–25s, 1080p, muted, WebM+MP4, ≤ 2.5 MB, poster frame extracted; showreel 60–90s via streaming host with poster; optional 9:16 social cuts stored alongside. All video lazy (`client:visible`), never autoplay with sound.
- **7.2** Replace external placeholder images with `astro:assets`-optimized local assets (AVIF/WebP, explicit dimensions). AC: zero `example.com` references; CLS < 0.1.
- **7.3** Self-host subsetted woff2 fonts (Fraunces variable, Inter, JetBrains Mono); remove Google Fonts CDN.
- **7.4** Lenis: disable under `prefers-reduced-motion`; evaluate whether its 22 KB still earns its place — if removed, replace with CSS scroll behavior. AC: budget report; initial JS ≤ 50 KB gz.
- **7.5** Lighthouse mobile ≥ 90 performance on Home, Work, one case study, in both themes. AC: numbers recorded against Phase 0 baseline.

## 8. PHASE 6 — SEO, METADATA, FEEDS

- **8.1** Per-locale titles/descriptions, `hreflang` (es, en, x-default), canonical URLs, sitemap excluding drafts, robots.txt.
- **8.2** JSON-LD: Organization (studio), Person (founder, `sameAs` LinkedIn/GitHub), VideoObject on cases, Article on posts, BreadcrumbList.
- **8.3** OG images per project/post from a designed template (title + category + still); verify previews render correctly when pasted into LinkedIn — LinkedIn is the primary channel.
- **8.4** RSS for Journal (ES primary), Plausible analytics, printable one-pager route (`/resumen`) with print stylesheet: capabilities + 3 cases + contact, for agencies forwarding internally.
- **8.5** Search Console verification + submission (human step, documented).

## 9. PHASE 7 — PLACEHOLDER → FINAL CONTENT SWAP

- **9.1 Content intake checklist** added to `CONTENT_STATUS.md` — what Eduardo must supply per item: **projects** (footage, client permission or anonymization decision, venue/dates, real metrics + how measured, team credits), **showreel** (edit or source clips), **products** (pricing, scope boundaries), **team** (names, roles, photos, permissions), **logos** (usage rights), **identity** (name, domain, email, WhatsApp).
- **9.2 Swap procedure per item:** receive assets → process per 7.1/7.2 → fill ES template → translate EN → Eduardo reviews → flip `draft: false` → build → verify page in 4 combinations → update tracker.
- **9.3 Launch gate (build-time check + report):** production contains zero lorem, zero `example.com`, zero unsourced stats, zero draft leakage into sitemap/feeds/nav. **Minimum launch set:** 3 published real cases with video + credits, 1 real product offer, founder bio, showreel or best-loop substitute, working form, confirmed trust page. AC: gate passes; report attached to final commit.

## 10. PHASE 8 — CONTENT OPERATIONS (`AUTHORING.md`)

Write `AUTHORING.md` so the studio can publish forever without re-reading this brief. It must contain:

- **10.1 Add a new project — 12 steps:** intake brief (template) → asset drop folder → encode video + extract poster → copy category archetype → fill ES (credits and stat-context mandatory) → translate EN → set related product/post links → Eduardo review → publish (`draft: false`) → curate (featured max 4; `order` rules: newest real work first) → build + 4-combination check → distribute (LinkedIn post + optional Journal making-of).
- **10.2** Add a product, add a Journal post (ES keyword target first), add a team member — same pattern, shorter.
- **10.3** Naming conventions (kebab-case slugs shared across locales, media folders per slug), translation rules (ES source of truth; EN never authored first), curation rules, and the **agent-assisted path**: Eduardo pastes a filled brief into OpenCode; OpenCode scaffolds the entry, processes assets, and stops at the review gate.
- **10.4** Future CMS note: git-based flow is the system of record now; if a non-technical team member joins, evaluate a headless CMS against these same schemas — do not implement now.
- AC: a dry run — follow `AUTHORING.md` literally to add one test project, verify, then remove it.

## 11. PHASE 9 — QA & LAUNCH

- **11.1 Full matrix pass:** every route × ES/EN × light/dark × 390/768/1440px — no overflow, clipping, overlap, dead controls, untranslated strings, or theme-flash. Keyboard-only navigation pass; reduced-motion pass.
- **11.2** Interaction stability: filters (repeat + back button), video (replay, scroll away/back), form (double submit, failure fallback), language toggle on every page, theme toggle persistence.
- **11.3** Redirects verified live (`/about`, `/work`, `/services`, `/contact`); 404 behavior; sitemap/robots/hreflang validated.
- **11.4** Deploy to Cloudflare Pages; env vars set; custom domain + business email (human steps, documented); form tested end-to-end **on production**.
- **11.5** Regenerate `PROJECT_REFERENCE.md` to v2.0 (new routes, collections, components, env vars, authoring pointers) and finalize `CONTENT_STATUS.md` with remaining PENDING-HUMAN items.
- **11.6** Post-launch checklist for Eduardo: LinkedIn company page, profile Featured links, Search Console, first Journal post announcement.

## 12. DEFINITION OF DONE

The site is done when: the launch gate (9.3) passes; all budgets (rule 6) hold; the form delivers real leads; a new project can be published by following `AUTHORING.md` alone; the studio name can be changed in one file; and every page — in Spanish, on a phone, in a meeting — makes a stranger believe we will not let their opening night fail.

---

Two things only you can unblock, Eduardo: the **name** (check domain + handles + IMPI before falling in love) and the **first three real case videos** — everything else in this brief has a default and cannot stall the build.