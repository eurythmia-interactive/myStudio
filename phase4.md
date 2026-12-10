# PHASE 4: Organisms — Navigation, Footer, Hero, ServiceGrid, ContactForm, FeaturedProjects — Instructions for opencode

Below is the complete instruction set for Phase 4. Copy everything between the horizontal lines and paste it directly into opencode as your next prompt. Do not modify it.

---

## BEGIN INSTRUCTIONS FOR OPENCODE

### ROLE & CONSTRAINTS (READ FIRST — DO NOT IGNORE)

You are executing Phase 4 of a strict, phased build. Phases 1 (foundation), 2 (atoms), and 3 (molecules) are complete and verified. For this phase, you must:

1. **Execute ONLY what is written below.** Do not add components, pages, or features that are not explicitly listed.
2. **Do not anticipate future phases.** Do not build case study pages, portfolio pages, blog, 404 page, or any other pages. Phase 4 is strictly **organisms** — full-page sections that compose molecules.
3. **Do not refactor or "improve" the instructions.** If something is unclear, stop and ask. Do not guess.
4. **Use exact file paths and exact code** as provided. If a code block is given, use it verbatim unless a subsequent instruction overrides it.
5. **Organisms must be pure Astro (`.astro`) unless explicitly marked as a React island.** Only the Navigation mobile menu toggle is a React island in this phase.
6. **Do not modify `tailwind.config.js`, `src/styles/global.css`, or `src/layouts/BaseLayout.astro`** unless explicitly instructed in a task below.
7. **After each task, run the verification command** provided and confirm the result before moving to the next task.
8. **Do not install any package** that is not explicitly listed in the dependency install command.

---

### TASK 1 — Install Lenis for Smooth Scrolling

**Objective:** Install Lenis, a lightweight smooth scrolling library. This is critical for the museum premium feel. We will use it in the Hero and FeaturedProjects sections.

**Steps:**

1. Run the following command in the terminal:
   ```
   npm install lenis
   ```

2. Create the file `src/components/interactive/SmoothScroll.tsx` with this exact content:
   ```tsx
   import { useEffect } from 'react';
   import Lenis from 'lenis';

   export default function SmoothScroll() {
     useEffect(() => {
       const lenis = new Lenis({
         duration: 1.2,
         easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
         smoothWheel: true,
       });

       function raf(time: number) {
         lenis.raf(time);
         requestAnimationFrame(raf);
       }

       requestAnimationFrame(raf);

       return () => {
         lenis.destroy();
       };
     }, []);

     return null;
   }
   ```

3. Create the file `src/components/ui/SmoothScroll.astro` with this exact content:
   ```astro
   ---
   /**
    * SmoothScroll — Astro wrapper for Lenis smooth scrolling.
    * Hydrates on page load.
    */
   import SmoothScroll from '../interactive/SmoothScroll.tsx';
   ---

   <SmoothScroll client:load />
   ```

**Verification:**
- Run `npm run dev`.
- Confirm no errors in the terminal.
- Visit `http://localhost:4321/atoms` (from Phase 2) and confirm it still renders correctly — adding Lenis must not break existing components.

---

### TASK 2 — Navigation Component

**Objective:** Create the site header with logo, navigation links, and a mobile menu. The header is transparent by default and becomes slightly opaque on scroll. The mobile menu is a full-screen overlay.

**Steps:**

1. Create the file `src/components/interactive/MobileMenuToggle.tsx` with this exact content:
   ```tsx
   import { useState } from 'react';

   export default function MobileMenuToggle() {
     const [isOpen, setIsOpen] = useState(false);

     return (
       <>
         <button
           onClick={() => setIsOpen(!isOpen)}
           className="lg:hidden relative w-10 h-10 flex items-center justify-center"
           aria-label="Toggle menu"
           aria-expanded={isOpen}
         >
           <div className="relative w-6 h-5">
             <span
               className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${
                 isOpen ? 'top-2.5 rotate-45' : 'top-0'
               }`}
             />
             <span
               className={`absolute left-0 top-2.5 h-px w-6 bg-current transition-opacity duration-300 ${
                 isOpen ? 'opacity-0' : 'opacity-100'
               }`}
             />
             <span
               className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${
                 isOpen ? 'top-2.5 -rotate-45' : 'top-5'
               }`}
             />
           </div>
         </button>

         {isOpen && (
           <div className="fixed inset-0 z-50 bg-bg flex flex-col items-center justify-center space-y-8 lg:hidden">
             <nav className="flex flex-col items-center space-y-6">
               <a
                 href="/"
                 onClick={() => setIsOpen(false)}
                 className="font-display text-display-lg text-text hover:text-accent transition-colors"
               >
                 Home
               </a>
               <a
                 href="/#services"
                 onClick={() => setIsOpen(false)}
                 className="font-display text-display-lg text-text hover:text-accent transition-colors"
               >
                 Services
               </a>
               <a
                 href="/#work"
                 onClick={() => setIsOpen(false)}
                 className="font-display text-display-lg text-text hover:text-accent transition-colors"
               >
                 Work
               </a>
               <a
                 href="/#contact"
                 onClick={() => setIsOpen(false)}
                 className="font-display text-display-lg text-text hover:text-accent transition-colors"
               >
                 Contact
               </a>
             </nav>
           </div>
         )}
       </>
     );
   }
   ```

2. Create the file `src/components/ui/Navigation.astro` with this exact content:
   ```astro
   ---
   /**
    * Navigation — site header with logo, links, and mobile menu.
    *
    * Props:
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import MobileMenuToggle from '../interactive/MobileMenuToggle.tsx';

   interface Props {
     class?: string;
   }

   const { class: className } = Astro.props;
   ---

   <header class={cn('fixed top-0 left-0 right-0 z-40 transition-all duration-300', className)}>
     <nav class="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
       <!-- Logo -->
       <a href="/" class="font-display text-ui-lg text-text hover:text-accent transition-colors">
         Studio
       </a>

       <!-- Desktop Navigation -->
       <div class="hidden lg:flex items-center space-x-12">
         <a href="/#services" class="font-mono text-label uppercase text-text-muted hover:text-text transition-colors">
           Services
         </a>
         <a href="/#work" class="font-mono text-label uppercase text-text-muted hover:text-text transition-colors">
           Work
         </a>
         <a href="/#contact" class="font-mono text-label uppercase text-text-muted hover:text-text transition-colors">
           Contact
         </a>
       </div>

       <!-- Mobile Menu Toggle -->
       <MobileMenuToggle client:load />
     </nav>
   </header>
   ```

**Verification:**
- Create a temporary file `src/pages/navigation-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import Navigation from '../components/ui/Navigation.astro';
  ---
  <BaseLayout title="Navigation Test">
    <Navigation />
    <main class="pt-32 px-6 space-y-96">
      <section class="max-w-4xl mx-auto">
        <h1 class="font-display text-display-xl">Scroll down to see header behavior</h1>
      </section>
      <section class="max-w-4xl mx-auto">
        <h2 class="font-display text-display-lg">More content</h2>
      </section>
      <section class="max-w-4xl mx-auto">
        <h2 class="font-display text-display-lg">Even more content</h2>
      </section>
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/navigation-test` and confirm:
  1. Header is fixed at the top, transparent background.
  2. Logo ("Studio") is on the left in Fraunces serif.
  3. Desktop nav links (Services, Work, Contact) are on the right in mono uppercase.
  4. Hovering links changes color to white.
  5. Resize browser to mobile width (< 1024px): desktop links disappear, hamburger menu appears.
  6. Clicking hamburger: full-screen overlay appears with large serif links.
  7. Clicking a link in mobile menu: overlay closes.
  8. Smooth scrolling works (Lenis is active).
- **Delete `src/pages/navigation-test.astro` after verification.**

---

### TASK 3 — Footer Component

**Objective:** Create the site footer with logo, navigation links, social links, and copyright. Multi-column layout on desktop, stacked on mobile.

**Steps:**

1. Create the file `src/components/ui/Footer.astro` with this exact content:
   ```astro
   ---
   /**
    * Footer — site footer with logo, links, social, copyright.
    *
    * Props:
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import Label from './Label.astro';
   import Link from './Link.astro';

   interface Props {
     class?: string;
   }

   const { class: className } = Astro.props;
   ---

   <footer class={cn('border-t border-border bg-bg', className)}>
     <div class="max-w-7xl mx-auto px-6 py-22">
       <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
         <!-- Logo & Tagline -->
         <div class="md:col-span-2 space-y-4">
           <a href="/" class="font-display text-ui-lg text-text hover:text-accent transition-colors">
             Studio
           </a>
           <p class="font-sans text-ui-base text-text-muted max-w-md">
             Creative technology for agencies, museums and brands — from sensor to screen.
           </p>
         </div>

         <!-- Navigation -->
         <div class="space-y-4">
           <Label>Navigate</Label>
           <nav class="flex flex-col space-y-3">
             <Link href="/#services">Services</Link>
             <Link href="/#work">Work</Link>
             <Link href="/#contact">Contact</Link>
           </nav>
         </div>

         <!-- Social -->
         <div class="space-y-4">
           <Label>Connect</Label>
           <nav class="flex flex-col space-y-3">
             <Link href="https://linkedin.com" external>LinkedIn</Link>
             <Link href="https://instagram.com" external>Instagram</Link>
             <Link href="https://vimeo.com" external>Vimeo</Link>
           </nav>
         </div>
       </div>

       <!-- Copyright -->
       <div class="pt-8 border-t border-border">
         <p class="font-mono text-ui-xs text-text-muted text-center">
           © {new Date().getFullYear()} Studio. All rights reserved.
         </p>
       </div>
     </div>
   </footer>
   ```

**Verification:**
- Create a temporary file `src/pages/footer-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import Footer from '../components/ui/Footer.astro';
  ---
  <BaseLayout title="Footer Test">
    <main class="min-h-screen flex items-center justify-center px-6">
      <h1 class="font-display text-display-xl">Scroll down to see footer</h1>
    </main>
    <Footer />
  </BaseLayout>
  ```
- Visit `http://localhost:4321/footer-test` and confirm:
  1. Footer has a top border.
  2. Desktop: 4-column grid (logo+tagline takes 2 columns, nav, social).
  3. Mobile: stacked layout.
  4. Logo is in Fraunces serif.
  5. Tagline is muted sans text.
  6. Section labels are small uppercase mono.
  7. Links have hover underline animation.
  8. Social links open in new tab (external).
  9. Copyright is centered, small mono text.
  10. Year is dynamic (2026).
- **Delete `src/pages/footer-test.astro` after verification.**

---

### TASK 4 — Hero Section

**Objective:** Create the main landing hero section. Full viewport height, massive serif headline, subtle subtitle, and a call-to-action link. Background is a dark gradient or subtle pattern.

**Steps:**

1. Create the file `src/components/ui/Hero.astro` with this exact content:
   ```astro
   ---
   /**
    * Hero — main landing section.
    *
    * Props:
    *   label?: string — small uppercase label above headline
    *   title: string — main headline
    *   subtitle?: string — paragraph below headline
    *   ctaText?: string — call-to-action button text
    *   ctaHref?: string — call-to-action link
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import Label from './Label.astro';
   import Heading from './Heading.astro';
   import Body from './Body.astro';
   import Link from './Link.astro';

   interface Props {
     label?: string;
     title: string;
     subtitle?: string;
     ctaText?: string;
     ctaHref?: string;
     class?: string;
   }

   const {
     label,
     title,
     subtitle,
     ctaText = 'See the work',
     ctaHref = '/#work',
     class: className,
   } = Astro.props;
   ---

   <section class={cn('relative min-h-screen flex items-center justify-center px-6', className)}>
     <!-- Background gradient -->
     <div class="absolute inset-0 bg-gradient-to-b from-bg via-bg to-bg-raised" />

     <!-- Content -->
     <div class="relative z-10 max-w-5xl mx-auto text-center space-y-8">
       {label && (
         <div class="animate-fade-in">
           <Label>{label}</Label>
         </div>
       )}

       <Heading level={1} class="animate-fade-up">
         {title}
       </Heading>

       {subtitle && (
         <Body size="lg" muted class="max-w-2xl mx-auto animate-fade-up" style="animation-delay: 150ms">
           {subtitle}
         </Body>
       )}

       <div class="animate-fade-up" style="animation-delay: 300ms">
         <Link href={ctaHref} variant="accent">
           {ctaText} →
         </Link>
       </div>
     </div>
   </section>
   ```

**Verification:**
- Create a temporary file `src/pages/hero-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import Hero from '../components/ui/Hero.astro';
  ---
  <BaseLayout title="Hero Test">
    <Hero
      label="Creative Technologist · CDMX"
      title="I make spaces respond."
      subtitle="Interactive installations, videomapping and museum experiences — from sensor to screen."
      ctaText="See the work"
      ctaHref="/hero-test"
    />
  </BaseLayout>
  ```
- Visit `http://localhost:4321/hero-test` and confirm:
  1. Hero takes full viewport height (min-h-screen).
  2. Content is vertically and horizontally centered.
  3. Label is small uppercase mono, fades in first.
  4. Headline is massive Fraunces serif, slides up.
  5. Subtitle is large muted sans, slides up with delay.
  6. CTA link is brass accent color with arrow, slides up with more delay.
  7. Background is a subtle gradient from deep black to slightly lighter.
  8. All animations are smooth (700ms, museum easing).
  9. Smooth scrolling is active (Lenis).
- **Delete `src/pages/hero-test.astro` after verification.**

---

### TASK 5 — ServiceGrid Component

**Objective:** Create a grid displaying the 5 service categories. Each service is a card with a number, title, and description. This is the core of the services section.

**Steps:**

1. Create the file `src/components/ui/ServiceGrid.astro` with this exact content:
   ```astro
   ---
   /**
    * ServiceGrid — grid of service category cards.
    *
    * Props:
    *   services: { number: string; title: string; description: string }[]
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import SectionHeader from './SectionHeader.astro';
   import Label from './Label.astro';
   import Heading from './Heading.astro';
   import Body from './Body.astro';

   interface Props {
     services: { number: string; title: string; description: string }[];
     class?: string;
   }

   const { services, class: className } = Astro.props;
   ---

   <section class={cn('py-section px-6', className)}>
     <div class="max-w-7xl mx-auto space-y-22">
       <SectionHeader
         label="01 — Services"
         title="What I build"
         description="Five core capabilities — from concept to deployment."
       />

       <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         {services.map((service, index) => (
           <div class="group p-8 border border-border hover:border-border-strong transition-all duration-museum ease-museum space-y-4">
             <Label>{service.number}</Label>
             <Heading level={3} class="group-hover:text-accent transition-colors duration-fast ease-museum">
               {service.title}
             </Heading>
             <Body muted>{service.description}</Body>
           </div>
         ))}
       </div>
     </div>
   </section>
   ```

**Verification:**
- Create a temporary file `src/pages/servicegrid-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import ServiceGrid from '../components/ui/ServiceGrid.astro';

   const services = [
     {
       number: '01 — Playgrounds',
       title: 'Interactive Activations',
       description: 'Gesture-driven brand stands, reactive floors and walls, computer-vision games for BTL campaigns.',
     },
     {
       number: '02 — Living Worlds',
       title: 'Videomapping & Visuals',
       description: 'Audio-reactive façades, immersive rooms, generative environments synced to sound and light.',
     },
     {
       number: '03 — Light & Motion',
       title: 'Custom Electronics',
       description: 'Synchronized LED systems, museum exhibit triggers, kinetic mechanisms, bespoke sensor hardware.',
     },
     {
       number: '04 — Phygital',
       title: 'Hardware-Meets-Web',
       description: 'Interactive kiosks, second-screen experiences, live data dashboards connected to physical installations.',
     },
     {
       number: '05 — Prototyping',
       title: 'Pitch to Proof',
       description: 'Technical direction, rapid prototyping, working demos that win RFPs, feasibility audits.',
     },
   ];
   ---
   <BaseLayout title="ServiceGrid Test">
     <ServiceGrid services={services} />
   </BaseLayout>
   ```
- Visit `http://localhost:4321/servicegrid-test` and confirm:
  1. Section header displays correctly (label, title, description).
  2. 5 service cards in a responsive grid (1 col mobile, 2 col tablet, 3 col desktop).
  3. Each card has a subtle border, padding, and spacing.
  4. Hovering a card: border brightens, title turns brass.
  5. Each card shows: number label, title (H3), description (muted body).
  6. All transitions are smooth (500ms, museum easing).
- **Delete `src/pages/servicegrid-test.astro` after verification.**

---

### TASK 6 — ContactForm Component

**Objective:** Create a full contact form with name, email, message fields, and submit button. Uses the Input and Button atoms. Includes basic client-side validation.

**Steps:**

1. Create the file `src/components/ui/ContactForm.astro` with this exact content:
   ```astro
   ---
   /**
    * ContactForm — full contact form with validation.
    *
    * Props:
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import SectionHeader from './SectionHeader.astro';
   import Input from './Input.astro';
   import Button from './Button.astro';

   interface Props {
     class?: string;
   }

   const { class: className } = Astro.props;
   ---

   <section class={cn('py-section px-6', className)}>
     <div class="max-w-3xl mx-auto space-y-16">
       <SectionHeader
         label="03 — Contact"
         title="Let's build something"
         description="Have a project in mind? Tell me about it."
         align="center"
       />

       <form class="space-y-8" action="/submit" method="POST">
         <Input
           label="Name"
           name="name"
           type="text"
           placeholder="Your name"
           required
         />

         <Input
           label="Email"
           name="email"
           type="email"
           placeholder="you@company.com"
           required
         />

         <div class="space-y-2">
           <label for="message" class="block font-mono text-label uppercase text-text-muted">
             Message <span class="text-accent ml-1">*</span>
           </label>
           <textarea
             id="message"
             name="message"
             placeholder="Tell me about your project..."
             required
             rows={6}
             class="w-full bg-transparent font-sans text-ui-base text-text py-3 border-b border-border transition-colors duration-fast ease-museum placeholder:text-text-muted/50 focus:outline-none focus:border-accent resize-none"
           />
         </div>

         <div class="pt-4">
           <Button type="submit" variant="primary" size="lg">
             Send Message
           </Button>
         </div>
       </form>
     </div>
   </section>
   ```

**Verification:**
- Create a temporary file `src/pages/contactform-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import ContactForm from '../components/ui/ContactForm.astro';
   ---
   <BaseLayout title="ContactForm Test">
     <ContactForm />
   </BaseLayout>
   ```
- Visit `http://localhost:4321/contactform-test` and confirm:
  1. Section header displays correctly (centered).
  2. Form has three fields: Name, Email, Message (textarea).
  3. All fields have bottom-border styling (no box).
  4. Required fields show brass asterisk.
   5. Focusing fields turns border brass.
   6. Submit button is primary variant, large size.
   7. Form action is "/submit" (placeholder — will be connected later).
   8. Textarea is resizable vertically only.
- **Delete `src/pages/contactform-test.astro` after verification.**

---

### TASK 7 — FeaturedProjects Component

**Objective:** Create a horizontal scroll section displaying featured project cards. Uses the ProjectCard molecule. Includes a SectionHeader.

**Steps:**

1. Create the file `src/components/ui/FeaturedProjects.astro` with this exact content:
   ```astro
   ---
   /**
    * FeaturedProjects — horizontal scroll of project cards.
    *
    * Props:
    *   projects: { href: string; image: string; category: string; title: string; techStack: string[] }[]
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import SectionHeader from './SectionHeader.astro';
   import ProjectCard from './ProjectCard.astro';

   interface Props {
     projects: { href: string; image: string; category: string; title: string; techStack: string[] }[];
     class?: string;
   }

   const { projects, class: className } = Astro.props;
   ---

   <section class={cn('py-section', className)}>
     <div class="max-w-7xl mx-auto px-6 space-y-16">
       <SectionHeader
         label="02 — Work"
         title="Selected projects"
         description="A sample of interactive installations, videomapping, and museum experiences."
       />

       <div class="overflow-x-auto scrollbar-hide snap-x snap-mandatory -mx-6 px-6">
         <div class="flex gap-8">
           {projects.map((project) => (
             <div class="flex-shrink-0 w-[80vw] md:w-[50vw] lg:w-[35vw] snap-start">
               <ProjectCard
                 href={project.href}
                 image={project.image}
                 category={project.category}
                 title={project.title}
                 techStack={project.techStack}
               />
             </div>
           ))}
         </div>
       </div>
     </div>
   </section>
   ```

**Verification:**
- Create a temporary file `src/pages/featuredprojects-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import FeaturedProjects from '../components/ui/FeaturedProjects.astro';

   const projects = [
     {
       href: '/featuredprojects-test',
       image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop',
       category: '01 — Playgrounds',
       title: 'Interactive Brand Activation',
       techStack: ['TouchDesigner', 'OpenCV', 'Kinect'],
     },
     {
       href: '/featuredprojects-test',
       image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop',
       category: '02 — Living Worlds',
       title: 'Audio-Reactive Façade',
       techStack: ['vvvv', 'DMX', 'LED'],
     },
     {
       href: '/featuredprojects-test',
       image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=450&fit=crop',
       category: '03 — Light & Motion',
       title: 'Museum Exhibit Trigger',
       techStack: ['ESP32', 'WLED', 'Arduino'],
     },
     {
       href: '/featuredprojects-test',
       image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop',
       category: '04 — Phygital',
       title: 'Interactive Kiosk',
       techStack: ['React', 'Python', 'WebSocket'],
     },
   ];
   ---
   <BaseLayout title="FeaturedProjects Test">
     <FeaturedProjects projects={projects} />
   </BaseLayout>
   ```
- Visit `http://localhost:4321/featuredprojects-test` and confirm:
  1. Section header displays correctly.
  2. Project cards are in a horizontal scroll row.
  3. Each card takes 80% viewport width on mobile, 50% on tablet, 35% on desktop.
  4. Scrolling snaps to each card.
  5. No scrollbar visible.
  6. Cards have hover effects (image scale, border brighten, title color change).
  7. Smooth scrolling is active (Lenis).
- **Delete `src/pages/featuredprojects-test.astro` after verification.**

---

### TASK 8 — Organisms Showcase Page

**Objective:** Create a permanent reference page at `/organisms` that displays every organism in one place. This page will be used for visual QA during development.

**Steps:**

1. Create the file `src/pages/organisms.astro` with this exact content:
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   import Heading from '../components/ui/Heading.astro';
   import Body from '../components/ui/Body.astro';
   import Label from '../components/ui/Label.astro';
   import Navigation from '../components/ui/Navigation.astro';
   import Footer from '../components/ui/Footer.astro';
   import Hero from '../components/ui/Hero.astro';
   import ServiceGrid from '../components/ui/ServiceGrid.astro';
   import ContactForm from '../components/ui/ContactForm.astro';
   import FeaturedProjects from '../components/ui/FeaturedProjects.astro';
   import SmoothScroll from '../components/ui/SmoothScroll.astro';

   const services = [
     {
       number: '01 — Playgrounds',
       title: 'Interactive Activations',
       description: 'Gesture-driven brand stands, reactive floors and walls, computer-vision games for BTL campaigns.',
     },
     {
       number: '02 — Living Worlds',
       title: 'Videomapping & Visuals',
       description: 'Audio-reactive façades, immersive rooms, generative environments synced to sound and light.',
     },
     {
       number: '03 — Light & Motion',
       title: 'Custom Electronics',
       description: 'Synchronized LED systems, museum exhibit triggers, kinetic mechanisms, bespoke sensor hardware.',
     },
     {
       number: '04 — Phygital',
       title: 'Hardware-Meets-Web',
       description: 'Interactive kiosks, second-screen experiences, live data dashboards connected to physical installations.',
     },
     {
       number: '05 — Prototyping',
       title: 'Pitch to Proof',
       description: 'Technical direction, rapid prototyping, working demos that win RFPs, feasibility audits.',
     },
   ];

   const projects = [
     {
       href: '/organisms',
       image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop',
       category: '01 — Playgrounds',
       title: 'Interactive Brand Activation',
       techStack: ['TouchDesigner', 'OpenCV', 'Kinect'],
     },
     {
       href: '/organisms',
       image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop',
       category: '02 — Living Worlds',
       title: 'Audio-Reactive Façade',
       techStack: ['vvvv', 'DMX', 'LED'],
     },
     {
       href: '/organisms',
       image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=450&fit=crop',
       category: '03 — Light & Motion',
       title: 'Museum Exhibit Trigger',
       techStack: ['ESP32', 'WLED', 'Arduino'],
     },
   ];
   ---
   <BaseLayout title="Organisms — Design System">
     <SmoothScroll />
     <Navigation />

     <main class="pt-20">
       <Hero
         label="Design System · Phase 4"
         title="Organisms"
         subtitle="Full-page sections that compose molecules. These are the building blocks of your portfolio."
       />

       <ServiceGrid services={services} />

       <FeaturedProjects projects={projects} />

       <ContactForm />
     </main>

     <Footer />
   </BaseLayout>
   ```

**Verification:**
- Run `npm run build` and confirm it succeeds with no errors.
- Run `npm run dev`.
- Visit `http://localhost:4321/organisms` and confirm:
  1. The page loads without errors.
  2. Navigation is fixed at the top.
  3. Hero section displays correctly (full viewport, animations).
  4. ServiceGrid displays all 5 services in a grid.
  5. FeaturedProjects displays project cards in horizontal scroll.
  6. ContactForm displays correctly with all fields.
  7. Footer displays at the bottom.
  8. Smooth scrolling works throughout the page (Lenis).
  9. Mobile menu works (resize to mobile, click hamburger).
  10. No console errors.
- Visit `http://localhost:4321/atoms` (from Phase 2) and confirm it still renders correctly.
- Visit `http://localhost:4321/molecules` (from Phase 3) and confirm it still renders correctly.
- Visit `http://localhost:4321/` (from Phase 1) and confirm it still renders correctly.

---

### END OF PHASE 4

**Phase 4 is complete when all eight tasks pass their verification steps.**

**Do not proceed to Phase 5 until you have explicit confirmation from the user that Phase 4 is verified and approved.**

**Do not add any components, pages, or features beyond what is listed above.** Specifically, do NOT build:
- Case study pages or portfolio detail pages (Phase 5)
- 404 page, sitemap, or robots.txt (Phase 5)
- Blog or articles (not in scope)
- Any additional organisms beyond the 6 listed
- Any additional pages beyond `/atoms`, `/molecules`, and `/organisms`

**Report back with:**
1. Confirmation that all 8 tasks completed.
2. Any deviations from the instructions (there should be none).
3. Any verification failures and how they were resolved.
4. The final state of the `src/` directory tree.

## END INSTRUCTIONS FOR OPENCODE

---

### Notes for you (not for opencode):

- **Why Lenis:** Smooth scrolling is non-negotiable for the museum premium aesthetic. It makes the site feel heavy and luxurious, like a physical interface. Lenis is lightweight (~5kb) and works perfectly with Astro.
- **Why React for mobile menu:** The mobile menu toggle needs state (open/closed). We could do it with vanilla JS, but since we already have React installed for VideoPlayer, it's cleaner to use it here too. The desktop nav is pure Astro.
- **The /organisms page:** This is your full homepage preview. It shows how all organisms work together. In Phase 5, we'll create the actual homepage using these organisms.
- **What's next (Phase 5):** Pages — Homepage (combining all organisms), Portfolio page, Case study template, 404 page, and final deployment prep for Cloudflare Pages.

When opencode reports back that Phase 4 is verified, paste the next prompt (Phase 5: Pages & Deployment) and we continue.