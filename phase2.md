# PHASE 2: Atoms — Typography, Button, Input, Link, Badge — Instructions for opencode

Below is the complete instruction set for Phase 2. Copy everything between the horizontal lines and paste it directly into opencode as your next prompt. Do not modify it.

---

## BEGIN INSTRUCTIONS FOR OPENCODE

### ROLE & CONSTRAINTS (READ FIRST — DO NOT IGNORE)

You are executing Phase 2 of a strict, phased build. Phase 1 (foundation, tokens, layout) is already complete and verified. For this phase, you must:

1. **Execute ONLY what is written below.** Do not add components, pages, or features that are not explicitly listed.
2. **Do not anticipate future phases.** Do not build cards, navigation, hero sections, video players, forms, or any molecules/organisms. Phase 2 is strictly **atoms** — the smallest indivisible UI elements.
3. **Do not refactor or "improve" the instructions.** If something is unclear, stop and ask. Do not guess.
4. **Use exact file paths and exact code** as provided. If a code block is given, use it verbatim unless a subsequent instruction overrides it.
5. **All components must be pure Astro components** (`.astro` files). Do not introduce React, Vue, Svelte, or any other framework for atoms. Atoms must work with zero client-side JavaScript.
6. **Do not modify `tailwind.config.js`, `astro.config.mjs`, `src/styles/global.css`, or `src/layouts/BaseLayout.astro`** unless explicitly instructed in a task below.
7. **After each task, run the verification command** provided and confirm the result before moving to the next task.
8. **Do not install any package** that is not explicitly listed in the dependency install command.

---

### TASK 1 — Install Utility Dependencies & Create `cn` Helper

**Objective:** Install the two tiny, industry-standard utilities used to safely merge Tailwind class strings, and create a shared `cn` helper that every atom will import.

**Steps:**

1. Run the following command in the terminal:
   ```
   npm install clsx tailwind-merge
   ```
   These are the only two new dependencies for this phase.

2. Create the directory `src/lib/` if it does not exist.

3. Create the file `src/lib/utils.ts` with this exact content:
   ```ts
   import { clsx, type ClassValue } from 'clsx';
   import { twMerge } from 'tailwind-merge';

   /**
    * Merge Tailwind class strings safely.
    * - clsx handles conditional classes
    * - twMerge resolves Tailwind conflicts (e.g. "p-2 p-4" → "p-4")
    */
   export function cn(...inputs: ClassValue[]) {
     return twMerge(clsx(inputs));
   }
   ```

**Verification:**
- Run `npm run dev`.
- No console errors.
- Confirm `src/lib/utils.ts` exists and the file imports resolve (no red squiggles in editor if using TypeScript).

---

### TASK 2 — Typography Primitives

**Objective:** Create a set of named typography components. Each component enforces the correct font family, size, weight, and color for its role in the design system. These are the ONLY components allowed to set typographic styles — no other component should hardcode `font-display`, `text-display-xl`, etc.

**Steps:**

1. Create the directory `src/components/ui/` if it does not exist.

2. Create the file `src/components/ui/Heading.astro` with this exact content:
   ```astro
   ---
   /**
    * Heading — editorial serif display text.
    *
    * Props:
    *   level: 1 | 2 | 3 | 4 | 5 | 6 — semantic level AND visual size
    *   class?: string — additional Tailwind classes (merged safely)
    */
   import { cn } from '@/lib/utils';

   interface Props {
     level: 1 | 2 | 3 | 4 | 5 | 6;
     class?: string;
   }

   const { level, class: className } = Astro.props;

   const sizeMap: Record<Props['level'], string> = {
     1: 'font-display text-display-xl tracking-tight',
     2: 'font-display text-display-lg tracking-tight',
     3: 'font-display text-display-md',
     4: 'font-display text-ui-lg',
     5: 'font-sans text-ui-base font-medium',
     6: 'font-sans text-ui-sm font-medium uppercase tracking-wide text-text-muted',
   };

   const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
   const classes = cn(sizeMap[level], 'text-text', className);
   ---

   <Tag class={classes}>
     <slot />
   </Tag>
   ```

3. Create the file `src/components/ui/Body.astro` with this exact content:
   ```astro
   ---
   /**
    * Body — default sans-serif paragraph text.
    *
    * Props:
    *   size?: 'sm' | 'base' | 'lg' — defaults to 'base'
    *   muted?: boolean — uses muted text color
    *   class?: string
    */
   import { cn } from '@/lib/utils';

   interface Props {
     size?: 'sm' | 'base' | 'lg';
     muted?: boolean;
     class?: string;
   }

   const { size = 'base', muted = false, class: className } = Astro.props;

   const sizeMap = {
     sm: 'text-ui-sm',
     base: 'text-ui-base',
     lg: 'text-ui-lg',
   };

   const classes = cn(
     'font-sans leading-relaxed',
     sizeMap[size],
     muted ? 'text-text-muted' : 'text-text',
     className
   );
   ---

   <p class={classes}>
     <slot />
   </p>
   ```

4. Create the file `src/components/ui/Label.astro` with this exact content:
   ```astro
   ---
   /**
    * Label — small, tracked-out, uppercase text.
    * Used for category tags, section eyebrows, metadata.
    *
    * Props:
    *   as?: 'span' | 'p' | 'label' — HTML tag to render
    *   class?: string
    */
   import { cn } from '@/lib/utils';

   interface Props {
     as?: 'span' | 'p' | 'label';
     class?: string;
   }

   const { as: Tag = 'span', class: className } = Astro.props;
   const classes = cn(
     'font-mono text-label uppercase text-text-muted',
     className
   );
   ---

   <Tag class={classes}>
     <slot />
   </Tag>
   ```

5. Create the file `src/components/ui/Caption.astro` with this exact content:
   ```astro
   ---
   /**
    * Caption — small secondary text for image captions, footnotes.
    */
   import { cn } from '@/lib/utils';

   interface Props {
     class?: string;
   }

   const { class: className } = Astro.props;
   const classes = cn('font-sans text-ui-xs text-text-muted', className);
   ---

   <p class={classes}>
     <slot />
   </p>
   ```

6. Create the file `src/components/ui/Mono.astro` with this exact content:
   ```astro
   ---
   /**
    * Mono — monospaced text for technical readouts, code, data.
    *
    * Props:
    *   as?: 'span' | 'code' | 'pre' | 'p'
    *   class?: string
    */
   import { cn } from '@/lib/utils';

   interface Props {
     as?: 'span' | 'code' | 'pre' | 'p';
     class?: string;
   }

   const { as: Tag = 'span', class: className } = Astro.props;
   const classes = cn('font-mono text-ui-sm text-text', className);
   ---

   <Tag class={classes}>
     <slot />
   </Tag>
   ```

**Verification:**
- Run `npm run dev`.
- Create a temporary file `src/pages/typography-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import Heading from '../components/ui/Heading.astro';
  import Body from '../components/ui/Body.astro';
  import Label from '../components/ui/Label.astro';
  import Caption from '../components/ui/Caption.astro';
  import Mono from '../components/ui/Mono.astro';
  ---
  <BaseLayout title="Typography Test">
    <main class="max-w-3xl mx-auto py-26 px-6 space-y-12">
      <Heading level={1}>Display XL — H1</Heading>
      <Heading level={2}>Display LG — H2</Heading>
      <Heading level={3}>Display MD — H3</Heading>
      <Heading level={4}>UI LG — H4</Heading>
      <Heading level={5}>Body medium — H5</Heading>
      <Heading level={6}>Label style — H6</Heading>

      <Body>Default body text. The quick brown fox jumps over the lazy dog.</Body>
      <Body size="lg">Large body text for intros and lead paragraphs.</Body>
      <Body size="sm" muted>Muted small body text for secondary information.</Body>

      <Label>01 — Category Label</Label>
      <Caption>Fig. 1 — Caption text for images or footnotes.</Caption>
      <Mono as="p">DMX_CH(1) = 255 · OSC /dev/ttyUSB0 · 60fps</Mono>
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/typography-test` and confirm:
  1. H1 renders in Fraunces serif, very large, soft white.
  2. H2 and H3 are progressively smaller, still serif.
  3. H4 is serif but at UI-large size.
  4. H5 and H6 are in Inter sans; H6 is uppercase, tracked out, muted.
  5. Body variants render correctly in Inter with proper sizes and colors.
  6. Label is in JetBrains Mono, uppercase, widely tracked, muted gray.
  7. Caption is small and muted.
  8. Mono is in JetBrains Mono.
- **Delete `src/pages/typography-test.astro` after verification.**

---

### TASK 3 — Button Component

**Objective:** Create the primary interactive atom. The Button supports three visual variants, three sizes, and can render as either a `<button>` or an `<a>` (when `href` is provided). It must have accessible focus states and a disabled state.

**Steps:**

1. Create the file `src/components/ui/Button.astro` with this exact content:
   ```astro
   ---
   /**
    * Button — primary interactive atom.
    *
    * Props:
    *   variant?: 'primary' | 'secondary' | 'ghost' — defaults to 'primary'
    *   size?: 'sm' | 'md' | 'lg' — defaults to 'md'
    *   href?: string — if provided, renders as <a>
    *   type?: 'button' | 'submit' | 'reset' — only for <button>
    *   disabled?: boolean
    *   class?: string
    */
   import { cn } from '@/lib/utils';

   interface Props {
     variant?: 'primary' | 'secondary' | 'ghost';
     size?: 'sm' | 'md' | 'lg';
     href?: string;
     type?: 'button' | 'submit' | 'reset';
     disabled?: boolean;
     class?: string;
   }

   const {
     variant = 'primary',
     size = 'md',
     href,
     type = 'button',
     disabled = false,
     class: className,
   } = Astro.props;

   const baseClasses =
     'inline-flex items-center justify-center font-sans text-ui-sm font-medium tracking-wide uppercase transition-all duration-museum ease-museum focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-40 disabled:pointer-events-none';

   const variantClasses = {
     primary:
       'bg-accent text-bg-inverse hover:bg-accent-hover',
     secondary:
       'bg-transparent text-text border border-border-strong hover:bg-border-subtle',
     ghost:
       'bg-transparent text-text hover:text-accent',
   };

   const sizeClasses = {
     sm: 'px-4 py-2 text-ui-xs',
     md: 'px-6 py-3',
     lg: 'px-8 py-4 text-ui-base',
   };

   const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
   ---

   {href ? (
     <a href={href} class={classes} aria-disabled={disabled ? 'true' : undefined}>
       <slot />
     </a>
   ) : (
     <button type={type} class={classes} disabled={disabled}>
       <slot />
     </button>
   )}
   ```

**Verification:**
- Create a temporary file `src/pages/button-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import Button from '../components/ui/Button.astro';
  ---
  <BaseLayout title="Button Test">
    <main class="max-w-3xl mx-auto py-26 px-6 space-y-12">
      <section class="space-y-4">
        <p class="font-mono text-label uppercase text-text-muted">Variants</p>
        <div class="flex flex-wrap gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </section>

      <section class="space-y-4">
        <p class="font-mono text-label uppercase text-text-muted">Sizes</p>
        <div class="flex flex-wrap items-center gap-4">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section class="space-y-4">
        <p class="font-mono text-label uppercase text-text-muted">States</p>
        <div class="flex flex-wrap gap-4">
          <Button disabled>Disabled</Button>
          <Button href="/button-test">As Link</Button>
        </div>
      </section>
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/button-test` and confirm:
  1. Primary button: brass/gold background, dark text, sharp corners.
  2. Secondary button: transparent background, 1px light border, white text.
  3. Ghost button: no background, no border, white text.
  4. Hover states: primary darkens slightly, secondary fills subtly, ghost turns brass.
  5. Disabled button is 40% opacity and not clickable.
  6. "As Link" button renders as an `<a>` tag (inspect in DevTools) but looks identical to a button.
  7. Keyboard focus (Tab to button) shows a brass ring with offset.
  8. All transitions are smooth (500ms, museum easing).
- **Delete `src/pages/button-test.astro` after verification.**

---

### TASK 4 — Input Component

**Objective:** Create the text input atom with museum-premium styling (bottom border only, no box), supporting label, helper text, and error state.

**Steps:**

1. Create the file `src/components/ui/Input.astro` with this exact content:
   ```astro
   ---
   /**
    * Input — text field with bottom-border styling.
    *
    * Props:
    *   label: string — visible label above the input
    *   name: string — form field name
    *   id?: string — defaults to name
    *   type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'number'
    *   placeholder?: string
    *   required?: boolean
    *   disabled?: boolean
    *   value?: string
    *   error?: string — if provided, shows error state and message
    *   helper?: string — helper text below input (hidden when error is shown)
    *   class?: string
    */
   import { cn } from '@/lib/utils';

   interface Props {
     label: string;
     name: string;
     id?: string;
     type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'number';
     placeholder?: string;
     required?: boolean;
     disabled?: boolean;
     value?: string;
     error?: string;
     helper?: string;
     class?: string;
   }

   const {
     label,
     name,
     id = name,
     type = 'text',
     placeholder,
     required = false,
     disabled = false,
     value,
     error,
     helper,
     class: className,
   } = Astro.props;

   const inputClasses = cn(
     'w-full bg-transparent font-sans text-ui-base text-text py-3',
     'border-b border-border transition-colors duration-fast ease-museum',
     'placeholder:text-text-muted/50',
     'focus:outline-none focus:border-accent',
     error && 'border-red-500 focus:border-red-500',
     disabled && 'opacity-40 cursor-not-allowed'
   );
   ---

   <div class={cn('space-y-2', className)}>
     <label for={id} class="block font-mono text-label uppercase text-text-muted">
       {label}
       {required && <span class="text-accent ml-1">*</span>}
     </label>

     <input
       id={id}
       name={name}
       type={type}
       placeholder={placeholder}
       required={required}
       disabled={disabled}
       value={value}
       class={inputClasses}
       aria-invalid={error ? 'true' : undefined}
       aria-describedby={error ? `${id}-error` : helper ? `${id}-helper` : undefined}
     />

     {error && (
       <p id={`${id}-error`} class="font-sans text-ui-xs text-red-400" role="alert">
         {error}
       </p>
     )}

     {!error && helper && (
       <p id={`${id}-helper`} class="font-sans text-ui-xs text-text-muted">
         {helper}
       </p>
     )}
   </div>
   ```

**Verification:**
- Create a temporary file `src/pages/input-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import Input from '../components/ui/Input.astro';
  ---
  <BaseLayout title="Input Test">
    <main class="max-w-xl mx-auto py-26 px-6 space-y-10">
      <Input label="Full Name" name="name" placeholder="Jane Doe" required />
      <Input label="Email" name="email" type="email" placeholder="jane@studio.com" helper="We'll never share your email." />
      <Input label="Broken Field" name="broken" value="bad value" error="This field is invalid." />
      <Input label="Disabled" name="disabled" value="Can't edit" disabled />
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/input-test` and confirm:
  1. Each input has a small uppercase mono label above it.
  2. Inputs have NO background box — only a bottom border.
  3. Clicking/focusing an input turns the bottom border brass.
  4. The required field shows a brass asterisk next to the label.
  5. The helper text appears below the email input in small muted text.
  6. The error field has a red bottom border and red error message below.
  7. The disabled field is faded and not editable.
  8. Placeholder text is muted.
- **Delete `src/pages/input-test.astro` after verification.**

---

### TASK 5 — Link Component

**Objective:** Create a styled inline text link with a subtle underline animation on hover. This is for use inside body copy and navigation, NOT for primary CTAs (use Button for those).

**Steps:**

1. Create the file `src/components/ui/Link.astro` with this exact content:
   ```astro
   ---
   /**
    * Link — styled inline text link with hover underline animation.
    *
    * Props:
    *   href: string
    *   variant?: 'default' | 'muted' | 'accent'
    *   external?: boolean — adds target="_blank" and rel="noopener"
    *   class?: string
    */
   import { cn } from '@/lib/utils';

   interface Props {
     href: string;
     variant?: 'default' | 'muted' | 'accent';
     external?: boolean;
     class?: string;
   }

   const { href, variant = 'default', external = false, class: className } = Astro.props;

   const variantClasses = {
     default: 'text-text hover:text-accent',
     muted: 'text-text-muted hover:text-text',
     accent: 'text-accent hover:text-accent-hover',
   };

   const classes = cn(
     'inline-block relative font-sans transition-colors duration-fast ease-museum',
     'after:content-[""] after:absolute after:left-0 after:bottom-[-2px]',
     'after:h-px after:w-0 after:bg-current after:transition-all after:duration-museum after:ease-museum',
     'hover:after:w-full',
     variantClasses[variant],
     className
   );
   ---

   <a
     href={href}
     class={classes}
     target={external ? '_blank' : undefined}
     rel={external ? 'noopener noreferrer' : undefined}
   >
     <slot />
   </a>
   ```

**Verification:**
- Create a temporary file `src/pages/link-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import Link from '../components/ui/Link.astro';
  import Body from '../components/ui/Body.astro';
  ---
  <BaseLayout title="Link Test">
    <main class="max-w-xl mx-auto py-26 px-6 space-y-8">
      <Body>Read the <Link href="/link-test">case study</Link> for details.</Body>
      <Body muted>See also <Link href="/link-test" variant="muted">this reference</Link>.</Body>
      <Body>Visit <Link href="/link-test" variant="accent" external>the studio</Link>.</Body>
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/link-test` and confirm:
  1. Default link is white text, turns brass on hover.
  2. Muted link is gray, turns white on hover.
  3. Accent link is brass, brightens on hover.
  4. Hovering any link causes a thin underline to animate in from left to right (1px, current color).
  5. External link has `target="_blank"` and `rel="noopener noreferrer"` (inspect in DevTools).
- **Delete `src/pages/link-test.astro` after verification.**

---

### TASK 6 — Badge Component

**Objective:** Create a small tag/badge component used to display tech stack items (e.g., "TouchDesigner", "ESP32", "OpenCV") on project cards. This is critical for the portfolio's "Node Card" aesthetic.

**Steps:**

1. Create the file `src/components/ui/Badge.astro` with this exact content:
   ```astro
   ---
   /**
    * Badge — small tag for tech stack, categories, status.
    *
    * Props:
    *   variant?: 'default' | 'accent' | 'outline'
    *   class?: string
    */
   import { cn } from '@/lib/utils';

   interface Props {
     variant?: 'default' | 'accent' | 'outline';
     class?: string;
   }

   const { variant = 'default', class: className } = Astro.props;

   const baseClasses =
     'inline-flex items-center font-mono text-ui-xs uppercase tracking-wider px-2.5 py-1 border';

   const variantClasses = {
     default: 'bg-bg-raised border-border text-text-muted',
     accent: 'bg-accent/10 border-accent/30 text-accent',
     outline: 'bg-transparent border-border-strong text-text',
   };

   const classes = cn(baseClasses, variantClasses[variant], className);
   ---

   <span class={classes}>
     <slot />
   </span>
   ```

**Verification:**
- Create a temporary file `src/pages/badge-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import Badge from '../components/ui/Badge.astro';
  ---
  <BaseLayout title="Badge Test">
    <main class="max-w-xl mx-auto py-26 px-6 space-y-8">
      <div class="flex flex-wrap gap-2">
        <Badge>TouchDesigner</Badge>
        <Badge>OpenCV</Badge>
        <Badge>ESP32</Badge>
        <Badge>WLED</Badge>
        <Badge variant="accent">Live</Badge>
        <Badge variant="outline">2024</Badge>
      </div>
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4221/badge-test` (corrected: 4321) and confirm:
  1. Default badges: dark raised background, subtle border, muted mono text, uppercase.
  2. Accent badge: subtle brass tint background, brass border, brass text.
  3. Outline badge: transparent background, stronger border, white text.
  4. All badges are small, monospaced, tightly spaced.
- **Delete `src/pages/badge-test.astro` after verification.**

---

### TASK 7 — Atoms Showcase Page

**Objective:** Create a permanent reference page at `/atoms` that displays every atom in one place. This page will be used for visual QA during development and can be removed or hidden before launch.

**Steps:**

1. Create the file `src/pages/atoms.astro` with this exact content:
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   import Heading from '../components/ui/Heading.astro';
   import Body from '../components/ui/Body.astro';
   import Label from '../components/ui/Label.astro';
   import Caption from '../components/ui/Caption.astro';
   import Mono from '../components/ui/Mono.astro';
   import Button from '../components/ui/Button.astro';
   import Input from '../components/ui/Input.astro';
   import Link from '../components/ui/Link.astro';
   import Badge from '../components/ui/Badge.astro';
   ---
   <BaseLayout title="Atoms — Design System">
     <main class="max-w-4xl mx-auto py-26 px-6 space-y-22">

       <header class="space-y-4 border-b border-border pb-12">
         <Label>Design System · Phase 2</Label>
         <Heading level={1}>Atoms</Heading>
         <Body muted>The smallest indivisible UI elements. Zero client-side JavaScript.</Body>
       </header>

       <!-- TYPOGRAPHY -->
       <section class="space-y-8">
         <Heading level={2}>Typography</Heading>

         <div class="space-y-6">
           <Heading level={1}>Display XL — H1</Heading>
           <Heading level={2}>Display LG — H2</Heading>
           <Heading level={3}>Display MD — H3</Heading>
           <Heading level={4}>UI LG — H4</Heading>
           <Heading level={5}>Body Medium — H5</Heading>
           <Heading level={6}>Label Style — H6</Heading>
         </div>

         <div class="space-y-4 pt-8">
           <Body>Default body text — used for paragraphs and general content.</Body>
           <Body size="lg">Large body — used for intros and lead paragraphs.</Body>
           <Body size="sm" muted>Muted small body — used for secondary information.</Body>
           <Label>01 — Category Label</Label>
           <Caption>Fig. 1 — Caption for images or footnotes.</Caption>
           <Mono as="p">DMX_CH(1) = 255 · OSC /dev/ttyUSB0 · 60fps</Mono>
         </div>
       </section>

       <!-- BUTTONS -->
       <section class="space-y-8">
         <Heading level={2}>Button</Heading>

         <div class="space-y-6">
           <div>
             <Label as="p" class="mb-4 block">Variants</Label>
             <div class="flex flex-wrap gap-4">
               <Button variant="primary">Primary</Button>
               <Button variant="secondary">Secondary</Button>
               <Button variant="ghost">Ghost</Button>
             </div>
           </div>

           <div>
             <Label as="p" class="mb-4 block">Sizes</Label>
             <div class="flex flex-wrap items-center gap-4">
               <Button size="sm">Small</Button>
               <Button size="md">Medium</Button>
               <Button size="lg">Large</Button>
             </div>
           </div>

           <div>
             <Label as="p" class="mb-4 block">States</Label>
             <div class="flex flex-wrap gap-4">
               <Button disabled>Disabled</Button>
               <Button href="/atoms">As Link</Button>
             </div>
           </div>
         </div>
       </section>

       <!-- INPUTS -->
       <section class="space-y-8">
         <Heading level={2}>Input</Heading>

         <div class="max-w-md space-y-8">
           <Input label="Full Name" name="name" placeholder="Jane Doe" required />
           <Input label="Email" name="email" type="email" placeholder="jane@studio.com" helper="We'll never share your email." />
           <Input label="Error State" name="err" value="bad" error="This field is invalid." />
           <Input label="Disabled" name="dis" value="Can't edit" disabled />
         </div>
       </section>

       <!-- LINKS -->
       <section class="space-y-8">
         <Heading level={2}>Link</Heading>

         <div class="space-y-4">
           <Body>Read the <Link href="/atoms">case study</Link> for details.</Body>
           <Body muted>See also <Link href="/atoms" variant="muted">this reference</Link>.</Body>
           <Body>Visit <Link href="/atoms" variant="accent" external>the studio</Link>.</Body>
         </div>
       </section>

       <!-- BADGES -->
       <section class="space-y-8">
         <Heading level={2}>Badge</Heading>

         <div class="flex flex-wrap gap-2">
           <Badge>TouchDesigner</Badge>
           <Badge>OpenCV</Badge>
           <Badge>ESP32</Badge>
           <Badge>WLED</Badge>
           <Badge>Arduino</Badge>
           <Badge variant="accent">Live</Badge>
           <Badge variant="outline">2024</Badge>
         </div>
       </section>

     </main>
   </BaseLayout>
   ```

**Verification:**
- Run `npm run build` and confirm it succeeds with no errors.
- Run `npm run dev`.
- Visit `http://localhost:4321/atoms` and confirm:
  1. The page loads without errors.
  2. All sections render: Typography, Button, Input, Link, Badge.
  3. Every atom looks correct (matches the individual verifications from Tasks 2–6).
  4. The layout is clean, with generous spacing between sections.
  5. No console errors.
- Visit `http://localhost:4321/` (the homepage from Phase 1) and confirm it still renders correctly — Phase 2 must not have broken Phase 1.

---

### END OF PHASE 2

**Phase 2 is complete when all seven tasks pass their verification steps.**

**Do not proceed to Phase 3 until you have explicit confirmation from the user that Phase 2 is verified and approved.**

**Do not add any components, pages, or features beyond what is listed above.** Specifically, do NOT build:
- Cards, project tiles, or grids (molecules — Phase 3)
- Navigation, header, or footer (organisms — Phase 4)
- Hero section or any full section (Phase 4)
- Video player, image gallery, carousel (media molecules — Phase 3)
- Contact form (organism — Phase 4)
- 404 page, sitemap, or any other page beyond `/atoms`

**Report back with:**
1. Confirmation that all 7 tasks completed.
2. Any deviations from the instructions (there should be none).
3. Any verification failures and how they were resolved.
4. The final state of the `src/` directory tree.

## END INSTRUCTIONS FOR OPENCODE

---

### Notes for you (not for opencode):

- **Why these specific atoms:** Typography, Button, Input, Link, and Badge are the absolute minimum set you need before you can build any molecule. Everything else (cards, nav, hero, forms) is a composition of these five.
- **Why pure Astro for atoms:** Atoms must have zero JS by default. This keeps your Lighthouse score at 100 and ensures the site works even if the user has JS disabled. Interactive atoms (like a button with a loading spinner) will come later as React/Vue islands only where strictly needed.
- **The `/atoms` page:** This is your living style guide during development. You can keep it in production as a hidden route (e.g., `/dev/atoms`) or remove it before launch. It's invaluable for QA.
- **What's next (Phase 3):** Molecules — Card, VideoPlayer, ImageGallery, TechStack (badge group), and maybe a simple FeatureBlock. These compose atoms into functional UI pieces.

When opencode reports back that Phase 2 is verified, paste the next prompt (Phase 3: Molecules) and we continue.