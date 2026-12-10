# PHASE 5: Pages — Homepage, Portfolio, Case Studies, Services, About, Contact, 404 — Instructions for opencode

Below is the complete instruction set for Phase 5. Copy everything between the horizontal lines and paste it directly into opencode as your next prompt. Do not modify it.

---

## BEGIN INSTRUCTIONS FOR OPENCODE

### ROLE & CONSTRAINTS (READ FIRST — DO NOT IGNORE)

You are executing Phase 5 of a strict, phased build. Phases 1–4 (foundation, atoms, molecules, organisms) are complete and verified. For this phase, you must:

1. **Execute ONLY what is written below.** Do not add pages, components, or features that are not explicitly listed.
2. **Mobile-first is mandatory.** Every page must be designed and tested for mobile viewports first, then enhanced for tablet and desktop. Use Tailwind's mobile-first breakpoints (`md:`, `lg:`).
3. **Do not refactor or "improve" the instructions.** If something is unclear, stop and ask. Do not guess.
4. **Use exact file paths and exact code** as provided. If a code block is given, use it verbatim unless a subsequent instruction overrides it.
5. **All pages must use the BaseLayout** and include Navigation and Footer (except 404).
6. **Do not modify existing components** from Phases 1–4 unless explicitly instructed in a task below.
7. **After each task, run the verification command** provided and confirm the result before moving to the next task.
8. **Do not install any package** that is not explicitly listed in the dependency install command.
9. **Test every page at mobile viewport (375px width)** before moving to the next task.

---

### TASK 1 — Set Up Content Collections for Projects

**Objective:** Configure Astro Content Collections to manage project data in a type-safe way. Projects will be stored as Markdown files with frontmatter.

**Steps:**

1. Create the directory `src/content/projects/` if it does not exist.

2. Create the file `src/content/config.ts` with this exact content:
   ```ts
   import { z, defineCollection } from 'astro:content';

   const projectsCollection = defineCollection({
     type: 'content',
     schema: z.object({
       title: z.string(),
       category: z.string(),
       description: z.string(),
       image: z.string(),
       techStack: z.array(z.string()),
       client: z.string().optional(),
       year: z.number(),
       stats: z.array(z.object({
         value: z.string(),
         label: z.string(),
       })).optional(),
       challenge: z.string().optional(),
       solution: z.string().optional(),
       outcome: z.string().optional(),
       order: z.number().default(999),
       featured: z.boolean().default(false),
     }),
   });

   export const collections = {
     projects: projectsCollection,
   };
   ```

3. Create the file `src/content/projects/interactive-brand-activation.md` with this exact content:
   ```md
   ---
   title: "Interactive Brand Activation"
   category: "01 — Playgrounds"
   description: "A gesture-driven brand stand that turned passersby into participants, increasing dwell time by 340%."
   image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&h=675&fit=crop"
   techStack: ["TouchDesigner", "OpenCV", "Kinect", "WebSocket"]
   client: "Global Sportswear Brand"
   year: 2024
   stats:
     - value: "340%"
       label: "Dwell Time Increase"
     - value: "2.4k"
       label: "Daily Interactions"
     - value: "98%"
       label: "Uptime"
   challenge: "The brand needed a flagship store activation that would stop foot traffic and create shareable moments. Standard photo booths were no longer enough — they needed something that felt alive and responsive."
   solution: "I built a custom computer vision system using OpenCV and Kinect that tracks visitor gestures in real-time. When someone raises their arms, the digital environment reacts — particles explode, colors shift, and the brand logo animates. The entire experience runs on a single laptop with TouchDesigner orchestrating the logic."
   outcome: "The activation ran for 3 months in a high-traffic mall. Average dwell time increased from 8 seconds (industry standard) to 35 seconds. Social media mentions spiked 340%, and the client renewed the contract for two more locations."
   order: 1
   featured: true
   ---

   ## The Experience

   Visitors approach the installation and see a large screen displaying a calm, abstract environment. As they move, the system detects their presence. When they raise their arms, the environment explodes with energy — particles, colors, and motion respond to their gestures in real-time.

   ## Technical Architecture

   The system is built on a single high-performance laptop running TouchDesigner. A Kinect sensor captures depth data, which is processed by a custom OpenCV pipeline to detect body pose and gestures. The gesture data is sent via WebSocket to the TouchDesigner network, which drives the visual output and triggers audio cues.

   ## Hardware

   - Kinect Azure (depth sensor)
   - Custom laptop (RTX 3080, 32GB RAM)
   - 65" 4K display
   - Custom speaker system

   ## Code Highlights

   The core gesture detection runs at 60fps with sub-50ms latency. The system is designed to handle multiple simultaneous users without performance degradation.
   ```

4. Create the file `src/content/projects/audio-reactive-facade.md` with this exact content:
   ```md
   ---
   title: "Audio-Reactive Façade"
   category: "02 — Living Worlds"
   description: "A 40-meter building façade that pulses with live music, transforming architecture into a living instrument."
   image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=675&fit=crop"
   techStack: ["vvvv", "DMX", "Art-Net", "LED"]
   client: "International Music Festival"
   year: 2024
   stats:
     - value: "40m"
       label: "Façade Width"
     - value: "12k"
       label: "LED Pixels"
     - value: "3"
       label: "Nights"
   challenge: "The festival needed a centerpiece installation that would unify the event visually and create a sense of place. The building façade was massive (40m wide), and the visuals needed to be visible from 200 meters away while remaining detailed up close."
   solution: "I designed a custom LED matrix system with 12,000 individually addressable pixels. The visuals are generated in real-time using vvvv, with audio analysis driving the color, motion, and intensity. The system receives DMX/Art-Net signals and translates them to the LED controllers. Every beat, every frequency, every dynamic shift in the music is reflected in the architecture."
   outcome: "The installation became the most photographed moment of the festival. Attendees reported feeling 'inside the music.' The client commissioned a permanent version for their headquarters."
   order: 2
   featured: true
   ---

   ## The Experience

   As the sun sets, the building begins to breathe. Low frequencies pulse through the base, mid-ranges ripple across the middle, and high frequencies sparkle at the top. When the bass drops, the entire façade erupts in a wave of color that ripples from bottom to top.

   ## Technical Architecture

   The system is built on a cluster of three high-performance computers running vvvv. Audio is captured via a dedicated sound card and analyzed in real-time using FFT (Fast Fourier Transform). The audio data drives a custom shader network that generates the visuals. The output is sent via Art-Net to 24 LED controllers, each managing 500 pixels.

   ## Hardware

   - 12,000 RGBW LED pixels (custom spacing)
   - 24 LED controllers (Art-Net)
   - 3x High-performance computers (vvvv)
   - Custom power distribution (120A total)
   - Weatherproof enclosure (IP65)

   ## Code Highlights

   The audio analysis runs at 60fps with <10ms latency. The system automatically adjusts brightness based on ambient light conditions to maintain visibility without causing light pollution.
   ```

5. Create the file `src/content/projects/museum-exhibit-trigger.md` with this exact content:
   ```md
   ---
   title: "Museum Exhibit Trigger"
   category: "03 — Light, Motion & Matter"
   description: "A custom sensor system that wakes up museum exhibits when visitors approach, running 24/7 for 18 months."
   image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=675&fit=crop"
   techStack: ["ESP32", "WLED", "Arduino", "MQTT"]
   client: "National Science Museum"
   year: 2023
   stats:
     - value: "18mo"
       label: "Continuous Operation"
     - value: "2.4k"
       label: "Daily Triggers"
     - value: "99.7%"
       label: "Uptime"
   challenge: "The museum had 12 interactive exhibits that were always 'on,' wasting energy and burning out components. They needed a system that would detect visitor presence and activate exhibits only when needed, without compromising the experience."
   solution: "I designed a custom sensor network using ESP32 microcontrollers with Time-of-Flight sensors. Each exhibit has a sensor node that detects visitors within a 2-meter radius. When a visitor approaches, the node sends an MQTT message to a central broker, which triggers the exhibit's lighting, audio, and interactive elements. When the visitor leaves, the exhibit powers down after a 30-second delay."
   outcome: "Energy consumption dropped 67%. Component lifespan increased by 3x. The system has run continuously for 18 months with 99.7% uptime. The museum is expanding the system to 40 more exhibits."
   order: 3
   featured: true
   ---

   ## The Experience

   As you approach an exhibit, it wakes up. Lights fade in, audio begins, and interactive elements become active. When you leave, the exhibit gently powers down, saving energy and extending component life.

   ## Technical Architecture

   The system is built on a mesh network of ESP32 microcontrollers. Each node runs custom firmware that reads Time-of-Flight sensor data and publishes presence events to an MQTT broker. A central server (Raspberry Pi) runs a Node.js application that listens to MQTT messages and triggers exhibit actions via serial commands.

   ## Hardware

   - 12x ESP32 sensor nodes (custom PCB)
   - 12x VL53L0X Time-of-Flight sensors
   - 1x Raspberry Pi 4 (MQTT broker + control server)
   - Custom power management (sleep/wake cycles)
   - Weatherproof enclosures (IP54)

   ## Code Highlights

   The ESP32 firmware is written in C++ using the Arduino framework. It uses deep sleep modes to conserve power, waking only to check for presence every 100ms. The system is designed to handle network interruptions gracefully, with local fallback logic.
   ```

6. Create the file `src/content/projects/interactive-kiosk.md` with this exact content:
   ```md
   ---
   title: "Interactive Kiosk"
   category: "04 — Screens That Touch Back"
   description: "A phygital kiosk that bridges physical products with digital experiences, increasing conversion by 28%."
   image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&h=675&fit=crop"
   techStack: ["React", "Node.js", "WebSocket", "RFID"]
   client: "Luxury Retail Brand"
   year: 2024
   stats:
     - value: "28%"
       label: "Conversion Increase"
     - value: "4.2min"
       label: "Avg Session"
     - value: "15"
       label: "Locations"
   challenge: "The brand needed a way to showcase their full product catalog in limited retail space. Physical displays could only show 20% of inventory. They needed a digital solution that felt tactile and premium, not like a standard touchscreen."
   solution: "I built a custom kiosk application using React and Node.js. The interface is designed for touch, with large, responsive elements and smooth animations. Each product has an RFID tag. When a visitor picks up a product, the kiosk instantly displays detailed information, styling suggestions, and related items. The system syncs with the brand's inventory API to show real-time availability."
   outcome: "Average session time increased to 4.2 minutes (industry average: 45 seconds). Conversion rate increased 28%. The system is now deployed in 15 locations across 3 countries."
   order: 4
   featured: true
   ---

   ## The Experience

   Visitors pick up a product from the display. Instantly, the kiosk screen comes alive with detailed information, high-resolution images, and styling suggestions. They can explore related items, check availability in other sizes, and even add items to a digital wishlist that syncs to their phone.

   ## Technical Architecture

   The kiosk runs a custom React application on a commercial touchscreen. An RFID reader detects product tags and sends the data to a Node.js backend via WebSocket. The backend queries the brand's inventory API and returns product data, which is rendered in the React UI. The system is designed to handle multiple simultaneous interactions without lag.

   ## Hardware

   - 32" 4K touchscreen (commercial grade)
   - Custom kiosk enclosure (powder-coated steel)
   - RFID reader (13.56 MHz)
   - Industrial PC (fanless, solid-state)
   - Custom cable management

   ## Code Highlights

   The React application uses Framer Motion for smooth, 60fps animations. The WebSocket connection is designed to handle network interruptions gracefully, with automatic reconnection and local caching.
   ```

7. Create the file `src/content/projects/pitch-prototype-sprint.md` with this exact content:
   ```md
   ---
   title: "Pitch Prototype Sprint"
   category: "05 — From Pitch to Proof"
   description: "A working demo that won a $2.4M RFP — built in 10 days instead of the usual 6 weeks."
   image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=675&fit=crop"
   techStack: ["TouchDesigner", "Arduino", "Rapid Prototyping"]
   client: "Top-Tier Advertising Agency"
   year: 2024
   stats:
     - value: "10d"
       label: "Delivery Time"
     - value: "$2.4M"
       label: "RFP Won"
     - value: "1"
       label: "Working Demo"
   challenge: "The agency was pitching a major interactive installation for a global brand. They had a great concept but no way to demonstrate it. Standard renderings and storyboards weren't enough — the client needed to see it working."
   solution: "I ran a 10-day prototyping sprint. Days 1-2: Technical feasibility audit and architecture design. Days 3-7: Build a working MVP using off-the-shelf components (Arduino, basic sensors, TouchDesigner). Days 8-9: Polish the demo and create a presentation. Day 10: Rehearse the pitch with the agency team."
   outcome: "The agency won the $2.4M RFP. The client specifically cited the working demo as the deciding factor. The agency has since retained me for 3 more projects."
   order: 5
   featured: false
   ---

   ## The Experience

   The agency walked into the pitch meeting with a laptop and a small box. They set up a miniature version of the installation on the conference table. The client could interact with it, see the responses, and feel the magic. No renderings, no promises — just a working prototype.

   ## Technical Architecture

   The prototype was built using rapid prototyping techniques. Arduino microcontrollers handled sensor input, TouchDesigner generated the visuals, and a simple wooden frame served as the physical structure. The goal was not to build a production-ready system, but to demonstrate the core interaction and prove technical feasibility.

   ## Hardware

   - Arduino Mega (sensor input)
   - Ultrasonic sensors (presence detection)
   - Laptop (TouchDesigner)
   - Small LED strip (visual feedback)
   - Custom wooden frame (3 hours to build)

   ## Code Highlights

   The prototype code is intentionally simple and modular. Every component is designed to be swapped out for production-grade equivalents. The TouchDesigner network is documented with comments explaining how to scale each element.
   ```

**Verification:**
- Run `npm run dev`.
- Confirm no errors in the terminal.
- Confirm the files exist:
  - `src/content/config.ts`
  - `src/content/projects/interactive-brand-activation.md`
  - `src/content/projects/audio-reactive-facade.md`
  - `src/content/projects/museum-exhibit-trigger.md`
  - `src/content/projects/interactive-kiosk.md`
  - `src/content/projects/pitch-prototype-sprint.md`

---

### TASK 2 — Build Homepage

**Objective:** Create the main homepage (`/`) that combines all organisms into a cohesive landing experience. Mobile-first design.

**Steps:**

1. Create the file `src/pages/index.astro` with this exact content:
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   import Navigation from '../components/ui/Navigation.astro';
   import Footer from '../components/ui/Footer.astro';
   import Hero from '../components/ui/Hero.astro';
   import ServiceGrid from '../components/ui/ServiceGrid.astro';
   import FeaturedProjects from '../components/ui/FeaturedProjects.astro';
   import ContactForm from '../components/ui/ContactForm.astro';
   import SmoothScroll from '../components/ui/SmoothScroll.astro';
   import { getCollection } from 'astro:content';

   const allProjects = await getCollection('projects');
   const featuredProjects = allProjects
     .filter((project) => project.data.featured)
     .sort((a, b) => a.data.order - b.data.order)
     .slice(0, 4)
     .map((project) => ({
       href: `/work/${project.slug}`,
       image: project.data.image,
       category: project.data.category,
       title: project.data.title,
       techStack: project.data.techStack,
     }));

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
   <BaseLayout title="Studio — Creative Technologist">
     <SmoothScroll />
     <Navigation />

     <main>
       <Hero
         label="Creative Technologist · CDMX"
         title="I make spaces respond."
         subtitle="Interactive installations, videomapping and museum experiences — from sensor to screen."
         ctaText="See the work"
         ctaHref="/#work"
       />

       <div id="services">
         <ServiceGrid services={services} />
       </div>

       <div id="work">
         <FeaturedProjects projects={featuredProjects} />
       </div>

       <div id="contact">
         <ContactForm />
       </div>
     </main>

     <Footer />
   </BaseLayout>
   ```

**Verification:**
- Run `npm run dev`.
- Visit `http://localhost:4321/` and confirm:
  1. **Mobile (375px):** Navigation shows hamburger menu, hero text scales down properly, service grid stacks to 1 column, featured projects scroll horizontally, contact form is full width.
  2. **Tablet (768px):** Service grid shows 2 columns, featured projects show 2 at a time.
  3. **Desktop (1440px):** Full layout with 3-column service grid, horizontal scrolling projects.
  4. Smooth scrolling works throughout.
  5. All anchor links work (click "See the work" scrolls to #work).
  6. No console errors.
- **Test at 375px width before proceeding.**

---

### TASK 3 — Build Portfolio Index Page

**Objective:** Create the `/work` page that displays all projects in a responsive grid. Mobile-first design.

**Steps:**

1. Create the file `src/pages/work/index.astro` with this exact content:
   ```astro
   ---
   import BaseLayout from '../../layouts/BaseLayout.astro';
   import Navigation from '../../components/ui/Navigation.astro';
   import Footer from '../../components/ui/Footer.astro';
   import SectionHeader from '../../components/ui/SectionHeader.astro';
   import ProjectCard from '../../components/ui/ProjectCard.astro';
   import SmoothScroll from '../../components/ui/SmoothScroll.astro';
   import { getCollection } from 'astro:content';

   const allProjects = await getCollection('projects');
   const sortedProjects = allProjects.sort((a, b) => a.data.order - b.data.order);
   ---
   <BaseLayout title="Work — Studio">
     <SmoothScroll />
     <Navigation />

     <main class="pt-32 pb-22 px-6">
       <div class="max-w-7xl mx-auto space-y-16">
         <SectionHeader
           label="Portfolio"
           title="Selected work"
           description="A catalog of interactive installations, videomapping, and museum experiences."
         />

         <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
           {sortedProjects.map((project) => (
             <ProjectCard
               href={`/work/${project.slug}`}
               image={project.data.image}
               category={project.data.category}
               title={project.data.title}
               techStack={project.data.techStack}
             />
           ))}
         </div>
       </div>
     </main>

     <Footer />
   </BaseLayout>
   ```

**Verification:**
- Visit `http://localhost:4321/work` and confirm:
  1. **Mobile (375px):** Projects stack in 1 column, full width.
  2. **Tablet (768px):** Projects show in 2 columns.
  3. **Desktop (1440px):** Projects show in 2 columns with larger gaps.
  4. All project cards are clickable and link to `/work/[slug]`.
  5. Navigation and footer display correctly.
  6. No console errors.
- **Test at 375px width before proceeding.**

---

### TASK 4 — Build Case Study Template Page

**Objective:** Create the dynamic case study page (`/work/[slug]`) that displays individual project details. Mobile-first design.

**Steps:**

1. Create the file `src/pages/work/[slug].astro` with this exact content:
   ```astro
   ---
   import BaseLayout from '../../layouts/BaseLayout.astro';
   import Navigation from '../../components/ui/Navigation.astro';
   import Footer from '../../components/ui/Footer.astro';
   import Label from '../../components/ui/Label.astro';
   import Heading from '../../components/ui/Heading.astro';
   import Body from '../../components/ui/Body.astro';
   import Badge from '../../components/ui/Badge.astro';
   import Stat from '../../components/ui/Stat.astro';
   import ImageGallery from '../../components/ui/ImageGallery.astro';
   import SmoothScroll from '../../components/ui/SmoothScroll.astro';
   import { getCollection } from 'astro:content';

   export async function getStaticPaths() {
     const projects = await getCollection('projects');
     return projects.map((project) => ({
       params: { slug: project.slug },
       props: { project },
     }));
   }

   const { project } = Astro.props;
   const { data, Content } = project;
   ---
   <BaseLayout title={`${data.title} — Studio`}>
     <SmoothScroll />
     <Navigation />

     <main class="pt-32 pb-22">
       <!-- Hero Section -->
       <section class="px-6 mb-16">
         <div class="max-w-5xl mx-auto space-y-8">
           <Label>{data.category}</Label>
           <Heading level={1}>{data.title}</Heading>
           <Body size="lg" muted>{data.description}</Body>

           <!-- Meta Info -->
           <div class="flex flex-wrap gap-6 pt-4">
             {data.client && (
               <div>
                 <Label as="p" class="mb-1 block">Client</Label>
                 <Body>{data.client}</Body>
               </div>
             )}
             <div>
               <Label as="p" class="mb-1 block">Year</Label>
               <Body>{data.year}</Body>
             </div>
           </div>

           <!-- Tech Stack -->
           <div class="pt-4">
             <Label as="p" class="mb-3 block">Tech Stack</Label>
             <div class="flex flex-wrap gap-2">
               {data.techStack.map((tech) => (
                 <Badge>{tech}</Badge>
               ))}
             </div>
           </div>
         </div>
       </section>

       <!-- Featured Image -->
       <section class="px-6 mb-22">
         <div class="max-w-7xl mx-auto">
           <img
             src={data.image}
             alt={data.title}
             class="w-full h-auto object-cover"
           />
         </div>
       </section>

       <!-- Stats -->
       {data.stats && data.stats.length > 0 && (
         <section class="px-6 mb-22">
           <div class="max-w-5xl mx-auto">
             <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
               {data.stats.map((stat) => (
                 <Stat value={stat.value} label={stat.label} />
               ))}
             </div>
           </div>
         </section>
       )}

       <!-- Content -->
       <section class="px-6 mb-22">
         <div class="max-w-3xl mx-auto prose prose-invert">
           <Content />
         </div>
       </section>

       <!-- Challenge / Solution / Outcome -->
       {(data.challenge || data.solution || data.outcome) && (
         <section class="px-6 mb-22">
           <div class="max-w-5xl mx-auto space-y-12">
             {data.challenge && (
               <div class="space-y-4">
                 <Label>The Challenge</Label>
                 <Body>{data.challenge}</Body>
               </div>
             )}
             {data.solution && (
               <div class="space-y-4">
                 <Label>The Solution</Label>
                 <Body>{data.solution}</Body>
               </div>
             )}
             {data.outcome && (
               <div class="space-y-4">
                 <Label>The Outcome</Label>
                 <Body>{data.outcome}</Body>
               </div>
             )}
           </div>
         </section>
       )}
     </main>

     <Footer />
   </BaseLayout>
   ```

**Verification:**
- Visit `http://localhost:4321/work/interactive-brand-activation` and confirm:
  1. **Mobile (375px):** All content stacks vertically, images are full width, stats stack to 1 column.
  2. **Tablet (768px):** Stats show in 3 columns.
  3. **Desktop (1440px):** Content is centered with max-width constraints.
  4. All project data displays correctly (title, category, description, client, year, tech stack, stats).
  5. Markdown content renders properly.
  6. Challenge/Solution/Outcome sections display if present.
  7. Navigation and footer display correctly.
  8. No console errors.
- Test at least 2 different project pages (e.g., `/work/audio-reactive-facade`).
- **Test at 375px width before proceeding.**

---

### TASK 5 — Build Services Page

**Objective:** Create the `/services` page with detailed breakdowns of each service category. Mobile-first design.

**Steps:**

1. Create the file `src/pages/services.astro` with this exact content:
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   import Navigation from '../components/ui/Navigation.astro';
   import Footer from '../components/ui/Footer.astro';
   import SectionHeader from '../components/ui/SectionHeader.astro';
   import Label from '../components/ui/Label.astro';
   import Heading from '../components/ui/Heading.astro';
   import Body from '../components/ui/Body.astro';
   import Button from '../components/ui/Button.astro';
   import SmoothScroll from '../components/ui/SmoothScroll.astro';

   const services = [
     {
       number: '01',
       title: 'Playgrounds & Activations',
       description: 'Interactive installations that turn passersby into participants.',
       details: 'Gesture-driven brand stands, reactive floors and walls, computer-vision games for BTL campaigns. I build experiences that stop foot traffic and create shareable moments.',
       tech: ['TouchDesigner', 'OpenCV', 'Kinect', 'Custom Sensors'],
     },
     {
       number: '02',
       title: 'Living Worlds',
       description: 'Videomapping & real-time visuals that make architecture breathe.',
       details: 'Audio-reactive façades, immersive rooms, generative environments synced to sound and light. I transform static spaces into living, breathing experiences.',
       tech: ['TouchDesigner', 'vvvv', 'Projection Mapping', 'LED'],
     },
     {
       number: '03',
       title: 'Light, Motion & Matter',
       description: 'Custom electronics built to survive the public.',
       details: 'Synchronized LED systems, museum exhibit triggers, kinetic mechanisms, bespoke sensor hardware. I build hardware that runs 24/7 without failure.',
       tech: ['ESP32', 'WLED', 'Arduino', 'Custom PCBs'],
     },
     {
       number: '04',
       title: 'Screens That Touch Back',
       description: 'Phygital interfaces: where hardware meets the web.',
       details: 'Interactive kiosks, second-screen experiences, live data dashboards connected to physical installations. I bridge the gap between physical and digital.',
       tech: ['React', 'Node.js', 'WebSocket', 'RFID'],
     },
     {
       number: '05',
       title: 'From Pitch to Proof',
       description: 'Technical direction & rapid prototyping for agencies.',
       details: 'Working demos that win RFPs, feasibility audits, show-control design, and "rescue missions" for installations that keep failing. I turn concepts into reality.',
       tech: ['Rapid Prototyping', 'Technical Direction', 'Feasibility Audits'],
     },
   ];
   ---
   <BaseLayout title="Services — Studio">
     <SmoothScroll />
     <Navigation />

     <main class="pt-32 pb-22 px-6">
       <div class="max-w-7xl mx-auto space-y-22">
         <SectionHeader
           label="Services"
           title="What I build"
           description="Five core capabilities — from concept to deployment. Each service is tailored to your specific needs and can be combined for comprehensive solutions."
         />

         <div class="space-y-16">
           {services.map((service, index) => (
             <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-t border-border pt-12">
               <!-- Number -->
               <div class="lg:col-span-1">
                 <Label>{service.number}</Label>
               </div>

               <!-- Content -->
               <div class="lg:col-span-8 space-y-6">
                 <Heading level={2}>{service.title}</Heading>
                 <Body size="lg" muted>{service.description}</Body>
                 <Body>{service.details}</Body>

                 <!-- Tech -->
                 <div class="pt-4">
                   <Label as="p" class="mb-3 block">Core Technologies</Label>
                   <div class="flex flex-wrap gap-2">
                     {service.tech.map((tech) => (
                       <span class="font-mono text-ui-xs uppercase tracking-wider px-2.5 py-1 border border-border text-text-muted">
                         {tech}
                       </span>
                     ))}
                   </div>
                 </div>
               </div>

               <!-- CTA -->
               <div class="lg:col-span-3 flex lg:justify-end items-start">
                 <Button href="/contact" variant="secondary" size="sm">
                   Discuss Project
                 </Button>
               </div>
             </div>
           ))}
         </div>
       </div>
     </main>

     <Footer />
   </BaseLayout>
   ```

**Verification:**
- Visit `http://localhost:4321/services` and confirm:
  1. **Mobile (375px):** Each service stacks vertically, CTA button is full width at bottom.
  2. **Tablet (768px):** Layout remains stacked but with better spacing.
  3. **Desktop (1440px):** 12-column grid with number on left, content in middle, CTA on right.
  4. Each service displays: number, title, description, details, tech stack, CTA button.
  5. Services are separated by top borders.
  6. Navigation and footer display correctly.
  7. No console errors.
- **Test at 375px width before proceeding.**

---

### TASK 6 — Build About Page

**Objective:** Create the `/about` page with background, philosophy, and approach. Mobile-first design.

**Steps:**

1. Create the file `src/pages/about.astro` with this exact content:
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   import Navigation from '../components/ui/Navigation.astro';
   import Footer from '../components/ui/Footer.astro';
   import SectionHeader from '../components/ui/SectionHeader.astro';
   import Heading from '../components/ui/Heading.astro';
   import Body from '../components/ui/Body.astro';
   import Label from '../components/ui/Label.astro';
   import Button from '../components/ui/Button.astro';
   import SmoothScroll from '../components/ui/SmoothScroll.astro';
   ---
   <BaseLayout title="About — Studio">
     <SmoothScroll />
     <Navigation />

     <main class="pt-32 pb-22 px-6">
       <div class="max-w-5xl mx-auto space-y-22">
         <!-- Introduction -->
         <section class="space-y-8">
           <Label>About</Label>
           <Heading level={1}>I make spaces respond.</Heading>
           <Body size="lg" muted>
             A façade that pulses with the music. A museum exhibit that wakes up when a visitor approaches. A brand stand people line up around the block to try. I've spent my career building the layer where the physical and digital meet — and making it survive contact with real audiences.
           </Body>
         </section>

         <!-- Background -->
         <section class="space-y-6">
           <Heading level={2}>Background</Heading>
           <Body>
             As Director of Interactive BTL at an advertising agency, I owned the whole chain: concept, electronics, code, visuals, and the moment the doors open. That's my difference. I'm not a developer who dabbles in hardware, or an artist who outsources the engineering. I take a project from a napkin sketch and a breadboard to a polished, deployment-ready experience.
           </Body>
           <Body>
             After years and dozens of installations, my real product is a calm opening night: the tracking doesn't drop, the network holds, the show runs. When failure is not an option, experience is the feature.
           </Body>
         </section>

         <!-- Philosophy -->
         <section class="space-y-6">
           <Heading level={2}>Philosophy</Heading>
           <div class="space-y-4">
             <div class="space-y-2">
               <Label>Reliability Over Novelty</Label>
               <Body>
                 The most impressive installation is worthless if it crashes during opening night. I engineer for uptime, not just wow factor.
               </Body>
             </div>
             <div class="space-y-2">
               <Label>Simplicity Over Complexity</Label>
               <Body>
                 The best interactions feel effortless. I hide the complexity behind intuitive, responsive experiences that anyone can engage with.
               </Body>
             </div>
             <div class="space-y-2">
               <Label>Collaboration Over Silos</Label>
               <Body>
                 Great experiences require great teams. I work closely with designers, producers, and clients to ensure the technical vision aligns with the creative vision.
               </Body>
             </div>
           </div>
         </section>

         <!-- Approach -->
         <section class="space-y-6">
           <Heading level={2}>Approach</Heading>
           <Body>
             Every project starts with listening. I need to understand your audience, your space, your goals, and your constraints. From there, I design the technical architecture, prototype the core interaction, and iterate until it feels right.
           </Body>
           <Body>
             I believe in working prototypes over renderings, real data over assumptions, and calm deployments over heroic fixes. My goal is to make the technology disappear, leaving only the experience.
           </Body>
         </section>

         <!-- CTA -->
         <section class="pt-8 border-t border-border">
           <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
             <div>
               <Heading level={3}>Planning something ambitious?</Heading>
               <Body muted>Let's talk about how I can help.</Body>
             </div>
             <Button href="/contact" variant="primary" size="lg">
               Get in Touch
             </Button>
           </div>
         </section>
       </div>
     </main>

     <Footer />
   </BaseLayout>
   ```

**Verification:**
- Visit `http://localhost:4321/about` and confirm:
  1. **Mobile (375px):** All content stacks vertically, CTA section stacks with button full width.
  2. **Tablet (768px):** CTA section shows side-by-side.
  3. **Desktop (1440px):** Content is centered with max-width constraints.
  4. All sections display correctly: Introduction, Background, Philosophy, Approach, CTA.
  5. Typography hierarchy is clear (H1, H2, H3, body text).
  6. Navigation and footer display correctly.
  7. No console errors.
- **Test at 375px width before proceeding.**

---

### TASK 7 — Build Contact Page

**Objective:** Create the `/contact` page with full contact form and additional contact information. Mobile-first design.

**Steps:**

1. Create the file `src/pages/contact.astro` with this exact content:
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   import Navigation from '../components/ui/Navigation.astro';
   import Footer from '../components/ui/Footer.astro';
   import ContactForm from '../components/ui/ContactForm.astro';
   import Heading from '../components/ui/Heading.astro';
   import Body from '../components/ui/Body.astro';
   import Label from '../components/ui/Label.astro';
   import Link from '../components/ui/Link.astro';
   import SmoothScroll from '../components/ui/SmoothScroll.astro';
   ---
   <BaseLayout title="Contact — Studio">
     <SmoothScroll />
     <Navigation />

     <main class="pt-32 pb-22 px-6">
       <div class="max-w-5xl mx-auto">
         <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
           <!-- Contact Info -->
           <div class="lg:col-span-5 space-y-8">
             <div class="space-y-4">
               <Label>Contact</Label>
               <Heading level={1}>Let's build something.</Heading>
               <Body muted>
                 Have a project in mind? Tell me about it. I'm always open to discussing new opportunities, creative ideas, or chances to be part of your vision.
               </Body>
             </div>

             <div class="space-y-6 pt-4">
               <div class="space-y-2">
                 <Label>Email</Label>
                 <Link href="mailto:hello@studio.com" variant="accent">
                   hello@studio.com
                 </Link>
               </div>

               <div class="space-y-2">
                 <Label>Location</Label>
                 <Body>Mexico City, Mexico</Body>
                 <Body muted>Available for remote work worldwide</Body>
               </div>

               <div class="space-y-2">
                 <Label>Social</Label>
                 <div class="flex flex-col space-y-2">
                   <Link href="https://linkedin.com" external variant="accent">LinkedIn</Link>
                   <Link href="https://instagram.com" external variant="accent">Instagram</Link>
                   <Link href="https://vimeo.com" external variant="accent">Vimeo</Link>
                 </div>
               </div>
             </div>
           </div>

           <!-- Contact Form -->
           <div class="lg:col-span-7">
             <ContactForm />
           </div>
         </div>
       </div>
     </main>

     <Footer />
   </BaseLayout>
   ```

**Verification:**
- Visit `http://localhost:4321/contact` and confirm:
  1. **Mobile (375px):** Contact info and form stack vertically.
  2. **Tablet (768px):** Layout remains stacked but with better spacing.
  3. **Desktop (1440px):** 12-column grid with contact info on left (5 cols), form on right (7 cols).
  4. Contact info displays: email (clickable), location, social links (external).
  5. Contact form displays correctly with all fields.
  6. Navigation and footer display correctly.
  7. No console errors.
- **Test at 375px width before proceeding.**

---

### TASK 8 — Build 404 Page

**Objective:** Create a custom 404 error page. Mobile-first design.

**Steps:**

1. Create the file `src/pages/404.astro` with this exact content:
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   import Heading from '../components/ui/Heading.astro';
   import Body from '../components/ui/Body.astro';
   import Label from '../components/ui/Label.astro';
   import Button from '../components/ui/Button.astro';
   ---
   <BaseLayout title="404 — Page Not Found">
     <main class="min-h-screen flex items-center justify-center px-6">
       <div class="max-w-2xl text-center space-y-8">
         <Label>Error 404</Label>
         <Heading level={1}>Page not found.</Heading>
         <Body muted>
           The page you're looking for doesn't exist or has been moved. Let's get you back on track.
         </Body>
         <div class="pt-4">
           <Button href="/" variant="primary" size="lg">
             Back to Home
           </Button>
         </div>
       </div>
     </main>
   </BaseLayout>
   ```

**Verification:**
- Visit `http://localhost:4321/nonexistent-page` and confirm:
  1. **Mobile (375px):** Content is centered, button is full width.
  2. **Desktop (1440px):** Content is centered with max-width constraints.
  3. 404 message displays correctly.
  4. "Back to Home" button links to `/`.
  5. No Navigation or Footer (intentional for error pages).
  6. No console errors.
- **Test at 375px width before proceeding.**

---

### TASK 9 — Update Navigation Links

**Objective:** Update the Navigation component to include links to all new pages.

**Steps:**

1. Open `src/components/interactive/MobileMenuToggle.tsx` and update the navigation links to this exact content:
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
                 href="/work"
                 onClick={() => setIsOpen(false)}
                 className="font-display text-display-lg text-text hover:text-accent transition-colors"
               >
                 Work
               </a>
               <a
                 href="/services"
                 onClick={() => setIsOpen(false)}
                 className="font-display text-display-lg text-text hover:text-accent transition-colors"
               >
                 Services
               </a>
               <a
                 href="/about"
                 onClick={() => setIsOpen(false)}
                 className="font-display text-display-lg text-text hover:text-accent transition-colors"
               >
                 About
               </a>
               <a
                 href="/contact"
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

2. Open `src/components/ui/Navigation.astro` and update the desktop navigation links to this exact content:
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
         <a href="/work" class="font-mono text-label uppercase text-text-muted hover:text-text transition-colors">
           Work
         </a>
         <a href="/services" class="font-mono text-label uppercase text-text-muted hover:text-text transition-colors">
           Services
         </a>
         <a href="/about" class="font-mono text-label uppercase text-text-muted hover:text-text transition-colors">
           About
         </a>
         <a href="/contact" class="font-mono text-label uppercase text-text-muted hover:text-text transition-colors">
           Contact
         </a>
       </div>

       <!-- Mobile Menu Toggle -->
       <MobileMenuToggle client:load />
     </nav>
   </header>
   ```

**Verification:**
- Visit `http://localhost:4321/` and confirm:
  1. **Mobile (375px):** Hamburger menu shows all 5 links (Home, Work, Services, About, Contact).
  2. **Desktop (1440px):** All 5 links display in the header.
  3. All links navigate to the correct pages.
  4. Mobile menu closes after clicking a link.
  5. No console errors.
- **Test at 375px width before proceeding.**

---

### TASK 10 — Final Verification & Cleanup

**Objective:** Verify all pages work correctly and clean up any test pages from previous phases.

**Steps:**

1. Delete the following test/showcase pages if they exist:
   - `src/pages/atoms.astro`
   - `src/pages/molecules.astro`
   - `src/pages/organisms.astro`

2. Run `npm run build` and confirm it succeeds with no errors.

3. Run `npm run dev`.

4. Test every page at mobile viewport (375px width):
   - `/` (Homepage)
   - `/work` (Portfolio index)
   - `/work/interactive-brand-activation` (Case study)
   - `/work/audio-reactive-facade` (Case study)
   - `/services` (Services)
   - `/about` (About)
   - `/contact` (Contact)
   - `/nonexistent-page` (404)

5. Test every page at tablet viewport (768px width).

6. Test every page at desktop viewport (1440px width).

7. Confirm:
   - All navigation links work.
   - All anchor links work (e.g., `/#services` on homepage).
   - Mobile menu works on all pages.
   - Smooth scrolling works on all pages.
   - No console errors on any page.
   - All images load correctly.
   - All forms display correctly.

**Verification:**
- Confirm all 8 pages render correctly at all three viewports.
- Confirm no test pages remain.
- Confirm build succeeds with no errors.
- Confirm no console errors on any page.

---

### END OF PHASE 5

**Phase 5 is complete when all ten tasks pass their verification steps.**

**Do not proceed to Phase 6 until you have explicit confirmation from the user that Phase 5 is verified and approved.**

**Do not add any pages, components, or features beyond what is listed above.** Specifically, do NOT build:
- Blog or articles (not in scope)
- Additional case studies beyond the 5 provided
- Additional services beyond the 5 provided
- Any deployment configuration (Phase 6)

**Report back with:**
1. Confirmation that all 10 tasks completed.
2. Any deviations from the instructions (there should be none).
3. Any verification failures and how they were resolved.
4. The final state of the `src/pages/` directory tree.
5. Confirmation that all pages work at mobile (375px), tablet (768px), and desktop (1440px) viewports.

## END INSTRUCTIONS FOR OPENCODE

---

### Notes for you (not for opencode):

- **Mobile-first approach:** Every page is designed to work perfectly at 375px width first, then enhanced for larger screens. This ensures your portfolio looks great on phones, which is where most people will first discover your work.
- **Content Collections:** Using Astro's content collections gives you type-safe project data. You can easily add more projects by creating new markdown files in `src/content/projects/`.
- **The 5 sample projects:** These are realistic examples based on your actual capabilities. You can replace them with your real projects later.
- **What's next (Phase 6):** Deployment to Cloudflare Pages, environment variables, custom domain setup, and final optimization (image optimization, meta tags, analytics).

When opencode reports back that Phase 5 is verified, paste the next prompt (Phase 6: Deployment) and we continue.