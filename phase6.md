# Phase 6: Internationalization (EN/ES)

## Decisions

| Decision | Choice |
|----------|--------|
| Default locale | `es` (Spanish) — served at root `/` |
| Secondary locale | `en` (English) — served at `/en/...` |
| URL structure | No prefix for default (`/about`), prefix for secondary (`/en/about`) |
| Content status | Placeholder — real content in a later phase |

---

## 1. Translation Infrastructure

### New files

```
src/
└── i18n/
    ├── index.ts          # t() helper, getLocale(), locale utilities
    ├── ui.ts             # Shared UI strings (nav, footer, buttons, labels)
    ├── es.ts             # Spanish translations (default)
    └── en.ts             # English translations
```

### Translation dictionary shape

```ts
// src/i18n/ui.ts — typed key map
export const es = {
  // Navigation
  'nav.work': 'Trabajo',
  'nav.services': 'Servicios',
  'nav.about': 'Sobre mí',
  'nav.contact': 'Contacto',

  // Footer
  'footer.tagline': 'Tecnología creativa para agencias, museos y marcas — del sensor a la pantalla.',
  'footer.navigate': 'Navegar',
  'footer.connect': 'Conectar',
  'footer.rights': 'Todos los derechos reservados.',

  // Hero
  'hero.label': 'Tecnólogo Creativo · CDMX',
  'hero.title': 'Hago que los espacios respondan.',
  'hero.subtitle': 'Instalaciones interactivas, videomapping y experiencias museográficas — del sensor a la pantalla.',
  'hero.cta': 'Explora mi trabajo',
  'hero.scroll': 'Scroll',

  // ... all other strings
} as const;
```

### `t()` helper

```ts
// src/i18n/index.ts
import { es } from './es';
import { en } from './en';

const dictionaries = { es, en } as const;
type Locale = keyof typeof dictionaries;
type TranslationKey = keyof typeof es;

export function t(locale: Locale, key: TranslationKey): string {
  return dictionaries[locale][key] ?? dictionaries.es[key] ?? key;
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, locale] = url.pathname.split('/');
  if (locale === 'en') return 'en';
  return 'es'; // default
}
```

### Type safety

The `TranslationKey` type is derived from the Spanish dictionary. If a key exists in `es` but not `en` (or vice versa), TypeScript flags it. Both dictionaries must have the same keys.

---

## 2. Astro i18n Configuration

### `astro.config.mjs` changes

```ts
export default defineConfig({
  output: 'static',
  adapter: cloudflare(),
  integrations: [
    tailwind({ applyBaseStyles: false }),
    react(),
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,  // / for Spanish, /en/... for English
    },
  },
});
```

This generates:
- `/` → Spanish homepage
- `/about` → Spanish about
- `/en/` → English homepage
- `/en/about` → English about

---

## 3. BaseLayout Updates

### Changes to `src/layouts/BaseLayout.astro`

- Accept `locale` prop (or read from `Astro.currentLocale`)
- Set `<html lang={locale}>` dynamically
- Add `hreflang` link tags for SEO:
  ```html
  <link rel="alternate" hreflang="es" href={spanishUrl} />
  <link rel="alternate" hreflang="en" href={englishUrl} />
  <link rel="alternate" hreflang="x-default" href={spanishUrl} />
  ```
- Pass locale down to children via slot or context

---

## 4. Page Restructuring

### Current structure → New structure

```
src/pages/
├── index.astro              # Spanish homepage (default)
├── about.astro              # Spanish about
├── services.astro           # Spanish services
├── contact.astro            # Spanish contact
├── 404.astro                # Spanish 404
├── work/
│   ├── index.astro          # Spanish work grid
│   └── [slug].astro         # Spanish case study
└── en/                      # NEW — English pages
    ├── index.astro
    ├── about.astro
    ├── services.astro
    ├── contact.astro
    ├── 404.astro
    └── work/
        ├── index.astro
        └── [slug].astro
```

### Alternative: shared pages with locale detection

Instead of duplicating every page, we could use a single set of pages that detect locale from the URL and load the right translations. This is cleaner but requires Astro's `[...path]` catch-all or middleware.

**Recommended approach**: Duplicate page files under `en/`. They're thin — just import the same components and pass translated strings. This keeps each page explicit and easy to maintain.

### What changes in each page

Every hardcoded string becomes a `t()` call:

```astro
---
// Before
<BaseLayout title="Studio — Creative Technologist">
  <Hero title="I make spaces respond." />

// After
---
import { t, getLocaleFromUrl } from '@/i18n';
const locale = getLocaleFromUrl(Astro.url);
---
<BaseLayout title={t(locale, 'meta.homeTitle')}>
  <Hero title={t(locale, 'hero.title')} />
```

---

## 5. Component Updates

### Astro components (zero-JS)

All text in these components gets replaced with `t(locale, key)` calls. The `locale` is passed as a prop from the page:

| Component | Strings to extract |
|-----------|-------------------|
| `Navigation.astro` | Logo text (keep "Studio"), nav links |
| `Footer.astro` | Tagline, section labels, copyright |
| `Hero.astro` (wrapper) | Pass-through to React component |
| `CapabilitiesGrid.astro` | Section label, title, 6 card titles + descriptions, "Explore" text |
| `ProcessSection.astro` | Section label, title, description, 4 step titles + descriptions |
| `StatsSection.astro` | Section label, title, description, 4 stat labels + descriptions |
| `CTASection.astro` | Headline, description, button texts, location text |
| `ContactForm.astro` | Section label/title/description, form labels, placeholders, submit button |
| `SectionHeader.astro` | Already receives strings as props — no internal changes |
| `Heading/Body/Label/Mono/Caption` | No text content — wrappers only |

### React components (islands)

React components can't access `Astro.currentLocale`. They receive translations as props:

| Component | Changes |
|-----------|---------|
| `Hero.tsx` | Receives `label`, `title`, `subtitle`, `ctaText` as props (already does). Also needs `scroll` label. |
| `MobileMenuToggle.tsx` | Receives nav labels as props instead of hardcoding "Home", "Work", etc. |

The `.astro` wrappers pass translated strings:

```astro
<!-- Hero.astro wrapper -->
<Hero
  label={t(locale, 'hero.label')}
  title={t(locale, 'hero.title')}
  subtitle={t(locale, 'hero.subtitle')}
  ctaText={t(locale, 'hero.cta')}
  scrollLabel={t(locale, 'hero.scroll')}
  client:load
/>
```

---

## 6. Content Collections (Projects)

### Strategy

Projects need bilingual content. Two approaches:

**Option A: Separate files per locale** (recommended)
```
src/content/
├── projects/
│   ├── audio-reactive-facade.md          # Spanish (default)
│   └── en/
│       └── audio-reactive-facade.md      # English
```

**Option B: Single file, both languages in frontmatter**
```yaml
title: "Façada Audio-Reactiva"
title_en: "Audio-Reactive Façade"
description: "..."
description_en: "..."
```

**Recommended: Option A** — cleaner separation, each file is fully one language, markdown body doesn't need splitting.

### Content config changes

```ts
// src/content/config.ts
const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.string(),
    description: z.string(),
    // ... same fields, content is just in the matching locale
  }),
});

// Add a second collection for English projects
const projectsEnCollection = defineCollection({
  type: 'content',
  schema: z.object({ /* same schema */ }),
});
```

Or use a single collection with a `locale` field and filter in `getStaticPaths()`.

### Dynamic route changes

```astro
// src/pages/work/[slug].astro
export async function getStaticPaths() {
  const locale = /* from URL */;
  const projects = await getCollection(
    locale === 'en' ? 'projectsEn' : 'projects'
  );
  return projects.map(...);
}
```

---

## 7. Language Switcher

### New component: `LanguageSwitcher.astro`

```
src/components/ui/LanguageSwitcher.astro
```

- Shows "EN" / "ES" toggle in the navigation
- Highlights the current language
- Links to the same page in the other locale
- Mobile-friendly (fits in mobile menu too)

### Placement

- Desktop: added to the nav links row in `Navigation.astro`
- Mobile: added inside the `MobileMenuToggle.tsx` overlay

### URL computation

```astro
---
const currentPath = Astro.url.pathname; // e.g. /about or /en/about
const isEnglish = currentPath.startsWith('/en');
const basePath = isEnglish ? currentPath.replace('/en', '') : currentPath;
const switchUrl = isEnglish ? basePath : `/en${basePath}`;
---
```

---

## 8. SEO

| Tag | Value |
|-----|-------|
| `<html lang>` | `es` or `en` based on locale |
| `<link rel="alternate" hreflang="es">` | Spanish URL |
| `<link rel="alternate" hreflang="en">` | English URL |
| `<link rel="alternate" hreflang="x-default">` | Spanish URL (default) |
| `<meta name="description">` | Translated per locale |
| Canonical URL | Points to the current locale's URL |

---

## 9. Implementation Order

| Step | Task | Files |
|------|------|-------|
| 1 | Create `src/i18n/` with dictionaries and `t()` helper | `i18n/index.ts`, `i18n/es.ts`, `i18n/en.ts` |
| 2 | Update `astro.config.mjs` with i18n routing | `astro.config.mjs` |
| 3 | Update `BaseLayout.astro` — dynamic `lang`, `hreflang` | `layouts/BaseLayout.astro` |
| 4 | Extract all strings from components into dictionaries | All `src/components/ui/*.astro` |
| 5 | Update React components to receive translations as props | `Hero.tsx`, `MobileMenuToggle.tsx`, their `.astro` wrappers |
| 6 | Create `en/` page directory with English page files | `src/pages/en/*.astro` |
| 7 | Update existing pages to use `t()` and pass locale | `src/pages/*.astro`, `src/pages/work/*.astro` |
| 8 | Create `LanguageSwitcher.astro` component | `src/components/ui/LanguageSwitcher.astro` |
| 9 | Add language switcher to Navigation and MobileMenuToggle | `Navigation.astro`, `MobileMenuToggle.tsx` |
| 10 | Restructure content collections for bilingual projects | `src/content/config.ts`, project markdown files |
| 11 | Update `getStaticPaths()` for locale-aware project routing | `src/pages/work/[slug].astro` |
| 12 | Build test + verify all routes generate correctly | `npm run build` |

---

## 10. What's NOT in scope

- **Actual content writing** — all text stays as current English placeholders mapped to Spanish/English keys. Real content comes in a later phase.
- **Automated translation** — no API calls to translate. Dictionaries are manually maintained.
- **RTL support** — not needed for EN/ES.
- **Date/number formatting** — can be added later if needed.
- **Image localization** — same images for both locales.

---

## Open Questions

1. **Fallback behavior**: If an English translation is missing, should it fall back to Spanish silently or show a visible marker? (Recommendation: fall back silently for now, log warning in dev mode.)

2. **404 page**: Should there be a localized 404 for `/en/nonexistent`? (Astro handles this via `en/404.astro`.)

3. **Content collection fallback**: If a project doesn't have an English version yet, should the English route skip it or show the Spanish version? (Recommendation: skip — only show projects that have been translated.)
