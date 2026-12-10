# PHASE 1: Foundation & Design Tokens — Instructions for opencode

Below is the complete instruction set for Phase 1. Copy everything between the horizontal lines and paste it directly into opencode as your first prompt. Do not modify it.

---

## BEGIN INSTRUCTIONS FOR OPENCODE

### ROLE & CONSTRAINTS (READ FIRST — DO NOT IGNORE)

You are executing a strict, phased build of an Astro + Tailwind CSS design system. You will be given one phase at a time. For this phase, you must:

1. **Execute ONLY what is written below.** Do not add features, components, pages, or files that are not explicitly listed.
2. **Do not anticipate future phases.** Do not build buttons, cards, hero sections, or any UI components. Phase 1 is purely foundation and tokens.
3. **Do not refactor or "improve" the instructions.** If something is unclear, stop and ask. Do not guess.
4. **Use exact file paths and exact code** as provided. If a code block is given, use it verbatim unless a subsequent instruction overrides it.
5. **Use Tailwind CSS v3** (not v4) via the official `@astrojs/tailwind` integration. This is a deliberate choice for stability.
6. **Output must be static.** Configure Astro for `output: 'static'` — this site will deploy to Cloudflare Pages.
7. **After each task, run the verification command** provided and confirm the result before moving to the next task.
8. **Do not install any package** that is not explicitly listed in the dependency install command.

---

### TASK 1 — Project Initialization

**Objective:** Create a clean Astro project with Tailwind v3 integration, configured for static output.

**Steps:**

1. Run the following command in the terminal to scaffold the project:
   ```
   npm create astro@latest . -- --template minimal --no-install --no-git --typescript strict
   ```
   If the directory is not empty, confirm overwrite of config files only. Do not overwrite existing unrelated files.

2. Install the exact dependencies listed below in a single command:
   ```
   npm install @astrojs/tailwind tailwindcss@^3.4.0 @astrojs/cloudflare
   ```
   Notes:
   - `tailwindcss@^3.4.0` pins us to v3. Do NOT install v4.
   - `@astrojs/cloudflare` is the adapter for Cloudflare Pages deployment.

3. Create the file `astro.config.mjs` at the project root with this exact content:
   ```js
   import { defineConfig } from 'astro/config';
   import tailwind from '@astrojs/tailwind';
   import cloudflare from '@astrojs/cloudflare';

   export default defineConfig({
     output: 'static',
     adapter: cloudflare(),
     integrations: [tailwind({ applyBaseStyles: false })],
   });
   ```
   Note: `applyBaseStyles: false` is critical — we will inject our own base styles in a later step to control them precisely.

4. Create the file `tsconfig.json` at the project root with this exact content:
   ```json
   {
     "extends": "astro/tsconfigs/strict",
     "compilerOptions": {
       "baseUrl": ".",
       "paths": {
         "@/*": ["src/*"]
       }
     }
   }
   ```

**Verification:**
- Run `npm run dev` (after adding a minimal `dev` script if missing: `"dev": "astro dev"` in `package.json`).
- Confirm the dev server starts without errors on `http://localhost:4321`.
- Stop the server with Ctrl+C.
- Confirm the following files exist: `astro.config.mjs`, `tsconfig.json`, `package.json`, `src/` directory.

---

### TASK 2 — Tailwind Configuration with Design Tokens

**Objective:** Define the "Museum Premium" design tokens in `tailwind.config.js`. These tokens are the single source of truth for the entire design system.

**Steps:**

1. Create the file `tailwind.config.js` at the project root with this exact content:
   ```js
   /** @type {import('tailwindcss').Config} */
   export default {
     content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
     theme: {
       extend: {
         colors: {
           // --- BACKGROUNDS ---
           bg: {
             DEFAULT: '#0A0A0A',     // deepest black (page background)
             raised: '#141414',      // slightly lifted surface (cards, panels)
             subtle: '#1C1C1C',      // hover/active states on dark
             cream: '#F5F5F0',       // light mode alternative
           },
           // --- TEXT ---
           text: {
             DEFAULT: '#E5E5E5',     // primary body text
             muted: '#8A8A8A',       // secondary/caption text
             inverse: '#0A0A0A',     // text on light backgrounds
           },
           // --- BORDERS ---
           border: {
             DEFAULT: 'rgba(255, 255, 255, 0.10)',
             strong: 'rgba(255, 255, 255, 0.25)',
             subtle: 'rgba(255, 255, 255, 0.05)',
           },
           // --- ACCENT (brass/gold — use sparingly) ---
           accent: {
             DEFAULT: '#C5A059',
             hover: '#D4B06A',
             muted: '#8A7340',
           },
         },
         fontFamily: {
           // Editorial serif — for headlines and display text
           display: ['"Fraunces"', 'Georgia', 'serif'],
           // Neutral sans — for UI, body, navigation
           sans: ['"Inter"', 'system-ui', 'sans-serif'],
           // Monospace — for technical readouts, code, data
           mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
         },
         fontSize: {
           // Display scale (headlines) — uses fluid-ish sizing
           'display-xl': ['clamp(3.5rem, 8vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
           'display-lg': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
           'display-md': ['clamp(1.75rem, 3vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
           // UI scale
           'ui-lg': ['1.125rem', { lineHeight: '1.5' }],
           'ui-base': ['1rem', { lineHeight: '1.6' }],
           'ui-sm': ['0.875rem', { lineHeight: '1.5' }],
           'ui-xs': ['0.75rem', { lineHeight: '1.5' }],
           // Label scale — tracked out, uppercase feel
           'label': ['0.6875rem', { lineHeight: '1', letterSpacing: '0.15em' }],
         },
         spacing: {
           // Extended spacing for generous "museum wall" whitespace
           '18': '4.5rem',
           '22': '5.5rem',
           '26': '6.5rem',
           '30': '7.5rem',
           '34': '8.5rem',
           '38': '9.5rem',
           'section': 'clamp(6rem, 12vh, 10rem)', // standard section padding
         },
         borderRadius: {
           'sm': '2px',   // micro corners — default for this aesthetic
           'DEFAULT': '2px',
           'md': '4px',
         },
         transitionTimingFunction: {
           // Motion tokens — slow, elegant, physical
           'museum': 'cubic-bezier(0.22, 1, 0.36, 1)',
           'museum-in': 'cubic-bezier(0.64, 0, 0.08, 1)',
         },
         transitionDuration: {
           'slow': '700ms',
           'museum': '500ms',
           'fast': '200ms',
         },
         animation: {
           'fade-in': 'fadeIn 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
           'fade-up': 'fadeUp 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
         },
         keyframes: {
           fadeIn: {
             '0%': { opacity: '0' },
             '100%': { opacity: '1' },
           },
           fadeUp: {
             '0%': { opacity: '0', transform: 'translateY(16px)' },
             '100%': { opacity: '1', transform: 'translateY(0)' },
           },
         },
       },
     },
     plugins: [],
   };
   ```

2. **Do not add any plugins** (no typography plugin, no forms plugin). We will add them in later phases only if explicitly required.

**Verification:**
- Run `npm run dev`.
- Create a temporary test file `src/pages/test.astro` with this content:
  ```astro
  ---
  ---
  <div class="bg-bg text-text font-display text-display-xl">
    Test tokens loaded.
  </div>
  ```
- Visit `http://localhost:4321/test` and confirm:
  - The background is near-black (`#0A0A0A`).
  - The text is soft white (`#E5E5E5`).
  - The font renders as a serif (Fraunces — though it won't load yet, it should fall back to Georgia).
- Delete `src/pages/test.astro` after verification.

---

### TASK 3 — Global CSS & Base Styles

**Objective:** Create a single global stylesheet that resets defaults, loads fonts, and applies the base theme. This file is the ONLY place for global styles — all other styling happens via Tailwind utility classes.

**Steps:**

1. Create the directory `src/styles/` if it does not exist.

2. Create the file `src/styles/global.css` with this exact content:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;

   /* --- FONTS (loaded via Google Fonts CDN in the layout) --- */

   /* --- BASE LAYER --- */
   @layer base {
     html {
       /* Prevent horizontal overflow from any source */
       overflow-x: hidden;
       /* Smoother font rendering */
       -webkit-font-smoothing: antialiased;
       -moz-osx-font-smoothing: grayscale;
       /* Respect reduced motion preferences */
       text-size-adjust: 100%;
     }

     html,
     body {
       @apply bg-bg text-text font-sans text-ui-base;
     }

     /* Respect user motion preferences globally */
     @media (prefers-reduced-motion: reduce) {
       *,
       *::before,
       *::after {
         animation-duration: 0.01ms !important;
         animation-iteration-count: 1 !important;
         transition-duration: 0.01ms !important;
         scroll-behavior: auto !important;
       }
     }

     /* Selection styling — subtle brass accent */
     ::selection {
       background-color: rgba(197, 160, 89, 0.25);
       color: #F5F5F0;
     }

     /* Headings default to display font */
     h1, h2, h3, h4, h5, h6 {
       @apply font-display text-text font-normal tracking-tight;
     }

     /* Links — unstyled by default, styled per-component */
     a {
       @apply text-inherit no-underline;
     }

     /* Images — responsive by default */
     img, video {
       @apply max-w-full h-auto block;
     }
   }

   /* --- UTILITIES LAYER (custom utilities specific to this system) --- */
   @layer utilities {
     /* Truncate text to N lines */
     .line-clamp-2 {
       display: -webkit-box;
       -webkit-line-clamp: 2;
       -webkit-box-orient: vertical;
       overflow: hidden;
     }
     .line-clamp-3 {
       display: -webkit-box;
       -webkit-line-clamp: 3;
       -webkit-box-orient: vertical;
       overflow: hidden;
     }

     /* Hide scrollbar but keep functionality */
     .scrollbar-hide {
       -ms-overflow-style: none;
       scrollbar-width: none;
     }
     .scrollbar-hide::-webkit-scrollbar {
       display: none;
     }
   }
   ```

3. Create the file `src/env.d.ts` (if it does not exist) with this exact content:
   ```ts
   /// <reference types="astro/client" />
   ```

**Verification:**
- Run `npm run dev`.
- Visit `http://localhost:4321/` (the default Astro page, if any, or a blank page).
- Confirm in DevTools → Computed styles on `<body>`:
  - `background-color` is `rgb(10, 10, 10)`.
  - `color` is `rgb(229, 229, 229)`.
  - `font-family` begins with `Inter`.
- Confirm no console errors related to CSS or Tailwind.

---

### TASK 4 — Base Layout with Font Loading

**Objective:** Create the root layout that every page will use. This layout loads fonts from Google Fonts CDN and injects the global CSS.

**Steps:**

1. Create the directory `src/layouts/` if it does not exist.

2. Create the file `src/layouts/BaseLayout.astro` with this exact content:
   ```astro
   ---
   /**
    * BaseLayout.astro
    * Root layout for the entire site. All pages must be wrapped in this.
    * 
    * Props:
    *   title: string — the page <title>
    *   description?: string — meta description (defaults to studio tagline)
    */
   interface Props {
     title: string;
     description?: string;
   }

   const { title, description = 'Creative technology for agencies, museums and brands — from sensor to screen.' } = Astro.props;
   const canonicalURL = new URL(Astro.url.pathname, Astro.site ?? Astro.url.origin).href;
   ---

   <!doctype html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <meta name="viewport" content="width=device-width, initial-scale=1.0" />
       <meta name="description" content={description} />
       <link rel="canonical" href={canonicalURL} />

       <!-- Fonts: Fraunces (display), Inter (sans), JetBrains Mono (mono) -->
       <link rel="preconnect" href="https://fonts.googleapis.com" />
       <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
       <link
         href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..700,0..100;1,9..144,300..700,0..100&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
         rel="stylesheet"
       />

       <!-- Favicon placeholder — will be replaced in a later phase -->
       <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

       <title>{title}</title>
     </head>
     <body>
       <slot />
     </body>
   </html>

   <style is:global>
     /* Import global styles */
     @import '../styles/global.css';
   </style>
   ```

   **IMPORTANT NOTE ON THE STYLE TAG:** Astro's `<style is:global>` with `@import` can be unreliable. If the styles do not apply after this step, the alternative (preferred) approach is to import the CSS directly in the frontmatter. If you encounter this issue, replace the `<style is:global>` block at the bottom with this frontmatter import instead:
   ```astro
   ---
   import '../styles/global.css';
   ---
   ```
   And remove the `<style is:global>` block entirely. Use whichever method produces working styles — verify in the next step.

3. Create a minimal favicon at `public/favicon.svg` with this exact content:
   ```svg
   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#0A0A0A"/><circle cx="16" cy="16" r="4" fill="#C5A059"/></svg>
   ```

4. Replace the contents of `src/pages/index.astro` with this exact content (a minimal test page):
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   ---
   <BaseLayout title="Studio — Creative Technologist">
     <main class="min-h-screen flex items-center justify-center px-6">
       <div class="max-w-3xl text-center">
         <p class="font-mono text-label text-text-muted uppercase mb-8 animate-fade-in">
           Creative Technologist · CDMX
         </p>
         <h1 class="font-display text-display-xl text-text animate-fade-up">
           I make spaces respond.
         </h1>
         <p class="mt-8 text-ui-lg text-text-muted max-w-xl mx-auto animate-fade-up" style="animation-delay: 150ms">
           Interactive installations, videomapping and museum experiences — from sensor to screen.
         </p>
       </div>
     </main>
   </BaseLayout>
   ```

**Verification:**
- Run `npm run dev`.
- Visit `http://localhost:4321/`.
- Confirm all of the following:
  1. The page background is near-black (`#0A0A0A`).
  2. The small top line ("CREATIVE TECHNOLOGIST · CDMX") is rendered in JetBrains Mono, uppercase, widely tracked, muted gray.
  3. The main headline ("I make spaces respond.") is rendered in Fraunces serif, very large, soft white.
  4. The subtitle is rendered in Inter sans, muted gray.
  5. All three elements fade in on load (the headline slides up slightly).
  6. The favicon shows a small gold circle on black in the browser tab.
  7. No console errors.
  8. Resizing the browser causes the headline to scale fluidly (it uses `clamp()`).
- If fonts do NOT load (everything looks like Times New Roman / default serif), the `@import` in the style tag failed. Apply the alternative frontmatter import method described in Step 2 above and re-verify.

---

### TASK 5 — Cloudflare Pages Build Configuration

**Objective:** Ensure the project builds cleanly for Cloudflare Pages static deployment.

**Steps:**

1. Open `package.json` and confirm the `scripts` section contains at minimum:
   ```json
   "scripts": {
     "dev": "astro dev",
     "build": "astro build",
     "preview": "astro preview"
   }
   ```
   If the `build` script is missing or different, update it to match exactly.

2. Create the file `public/_headers` with this exact content (Cloudflare Pages custom headers for performance and security):
   ```
   /*
     X-Frame-Options: DENY
     X-Content-Type-Options: nosniff
     Referrer-Policy: strict-origin-when-cross-origin
     Permissions-Policy: camera=(), microphone=(), geolocation=()
   
   /assets/*
     Cache-Control: public, max-age=31536000, immutable
   ```

3. Run the build command:
   ```
   npm run build
   ```

**Verification:**
- The build must complete without errors or warnings.
- Confirm the `dist/` directory is created at the project root.
- Confirm `dist/index.html` exists.
- Confirm `dist/_headers` exists and contains the content from Step 2.
- Run `npm run preview` and visit the preview URL — confirm the page renders identically to the dev server.

---

### END OF PHASE 1

**Phase 1 is complete when all five tasks pass their verification steps.**

**Do not proceed to Phase 2 until you have explicit confirmation from the user that Phase 1 is verified and approved.**

**Do not add any components, pages, or features beyond what is listed above.** If you notice something "missing" (e.g., no Button component, no Navigation, no 404 page), ignore it. Those belong to later phases.

**Report back with:**
1. Confirmation that all 5 tasks completed.
2. Any deviations from the instructions (there should be none).
3. Any verification failures and how they were resolved.
4. The final state of the project tree (`src/` directory listing).

## END INSTRUCTIONS FOR OPENCODE

---

### Notes for you (not for opencode):

- **Why Tailwind v3, not v4:** v4 just shipped and the Astro integration is still maturing. v3.4 is rock-solid and every tutorial/Stack Overflow answer still applies. We can migrate later if needed.
- **Why Google Fonts CDN instead of self-hosted:** For Phase 1 speed. In Phase 5 or 6 we can switch to self-hosted via `@fontsource` packages for maximum performance and offline support. The preconnect hints already mitigate most of the latency.
- **Why `applyBaseStyles: false`:** This prevents Tailwind from injecting its default Preflight (which resets things like heading sizes and link colors in ways that would fight our museum aesthetic). We write our own base layer in `global.css` for total control.
- **The test page (`index.astro`)** is intentionally minimal. It serves as a visual smoke test for the tokens. We will replace it with the real Hero section in Phase 3.

When opencode reports back that Phase 1 is verified, paste the next prompt (Phase 2: Atoms — Button, Input, Typography primitives) and we continue.