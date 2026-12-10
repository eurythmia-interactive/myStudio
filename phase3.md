# PHASE 3: Molecules — SectionHeader, TechStack, Stat, ProjectCard, VideoPlayer, ImageGallery — Instructions for opencode

Below is the complete instruction set for Phase 3. Copy everything between the horizontal lines and paste it directly into opencode as your next prompt. Do not modify it.

---

## BEGIN INSTRUCTIONS FOR OPENCODE

### ROLE & CONSTRAINTS (READ FIRST — DO NOT IGNORE)

You are executing Phase 3 of a strict, phased build. Phases 1 (foundation) and 2 (atoms) are complete and verified. For this phase, you must:

1. **Execute ONLY what is written below.** Do not add components, pages, or features that are not explicitly listed.
2. **Do not anticipate future phases.** Do not build navigation, hero sections, footers, contact forms, case study pages, or any organisms. Phase 3 is strictly **molecules** — functional compositions of atoms.
3. **Do not refactor or "improve" the instructions.** If something is unclear, stop and ask. Do not guess.
4. **Use exact file paths and exact code** as provided. If a code block is given, use it verbatim unless a subsequent instruction overrides it.
5. **Molecules must be pure Astro (`.astro`) unless explicitly marked as a React island.** Only the VideoPlayer is a React island in this phase.
6. **Do not modify `tailwind.config.js`, `src/styles/global.css`, or `src/layouts/BaseLayout.astro`** unless explicitly instructed in a task below.
7. **After each task, run the verification command** provided and confirm the result before moving to the next task.
8. **Do not install any package** that is not explicitly listed in the dependency install command.

---

### TASK 1 — Install React Integration for VideoPlayer Island

**Objective:** Install the React integration so we can build the VideoPlayer as a client-side island. This is the ONLY React component in Phase 3. All other molecules remain pure Astro.

**Steps:**

1. Run the following command in the terminal:
   ```
   npm install @astrojs/react react react-dom
   ```

2. Open `astro.config.mjs` and update it to this exact content:
   ```js
   import { defineConfig } from 'astro/config';
   import tailwind from '@astrojs/tailwind';
   import cloudflare from '@astrojs/cloudflare';
   import react from '@astrojs/react';

   export default defineConfig({
     output: 'static',
     adapter: cloudflare(),
     integrations: [
       tailwind({ applyBaseStyles: false }),
       react(),
     ],
   });
   ```

3. Create the directory `src/components/interactive/` if it does not exist. This directory will hold all React islands.

**Verification:**
- Run `npm run dev`.
- Confirm no errors in the terminal.
- Visit `http://localhost:4321/atoms` (from Phase 2) and confirm it still renders correctly — adding React must not break existing atoms.

---

### TASK 2 — SectionHeader Component

**Objective:** Create a reusable section introduction component. This is used at the top of every major section (services, portfolio, case studies) to provide consistent visual rhythm. It composes the Label, Heading, and Body atoms.

**Steps:**

1. Create the file `src/components/ui/SectionHeader.astro` with this exact content:
   ```astro
   ---
   /**
    * SectionHeader — reusable section introduction.
    *
    * Props:
    *   label: string — small uppercase category label (e.g., "01 — Services")
    *   title: string — main heading
    *   description?: string — optional paragraph below heading
    *   align?: 'left' | 'center' — defaults to 'left'
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import Label from './Label.astro';
   import Heading from './Heading.astro';
   import Body from './Body.astro';

   interface Props {
     label: string;
     title: string;
     description?: string;
     align?: 'left' | 'center';
     class?: string;
   }

   const { label, title, description, align = 'left', class: className } = Astro.props;

   const alignClasses = {
     left: 'text-left items-start',
     center: 'text-center items-center',
   };
   ---

   <div class={cn('flex flex-col space-y-4 max-w-3xl', alignClasses[align], className)}>
     <Label>{label}</Label>
     <Heading level={2}>{title}</Heading>
     {description && <Body muted>{description}</Body>}
   </div>
   ```

**Verification:**
- Create a temporary file `src/pages/sectionheader-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import SectionHeader from '../components/ui/SectionHeader.astro';
  ---
  <BaseLayout title="SectionHeader Test">
    <main class="max-w-5xl mx-auto py-26 px-6 space-y-22">
      <SectionHeader
        label="01 — Services"
        title="What I build"
        description="Interactive installations, videomapping, and museum experiences — from sensor to screen."
      />

      <SectionHeader
        label="02 — Portfolio"
        title="Selected work"
        align="center"
      />
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/sectionheader-test` and confirm:
  1. First section: label is small uppercase mono, heading is large serif, description is muted sans. All left-aligned.
  2. Second section: same styling but center-aligned.
  3. Spacing between elements is consistent (space-y-4).
- **Delete `src/pages/sectionheader-test.astro` after verification.**

---

### TASK 3 — TechStack Component

**Objective:** Create a component that groups Badge atoms into a horizontal row. This is used on ProjectCards to show the tech stack (e.g., "TouchDesigner · OpenCV · ESP32").

**Steps:**

1. Create the file `src/components/ui/TechStack.astro` with this exact content:
   ```astro
   ---
   /**
    * TechStack — horizontal group of tech badges.
    *
    * Props:
    *   items: string[] — array of tech names
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import Badge from './Badge.astro';

   interface Props {
     items: string[];
     class?: string;
   }

   const { items, class: className } = Astro.props;
   ---

   <div class={cn('flex flex-wrap gap-2', className)}>
     {items.map((item) => (
       <Badge>{item}</Badge>
     ))}
   </div>
   ```

**Verification:**
- Create a temporary file `src/pages/techstack-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import TechStack from '../components/ui/TechStack.astro';
  ---
  <BaseLayout title="TechStack Test">
    <main class="max-w-xl mx-auto py-26 px-6">
      <TechStack items={['TouchDesigner', 'OpenCV', 'ESP32', 'WLED', 'Arduino']} />
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/techstack-test` and confirm:
  1. Badges are displayed in a horizontal row.
  2. If there are too many badges, they wrap to the next line.
  3. Each badge has consistent spacing (gap-2).
- **Delete `src/pages/techstack-test.astro` after verification.**

---

### TASK 4 — Stat Component

**Objective:** Create a component for displaying metrics and outcomes (e.g., "98% uptime", "12s avg dwell time"). This is critical for the "Outcome in client language" requirement in case studies.

**Steps:**

1. Create the file `src/components/ui/Stat.astro` with this exact content:
   ```astro
   ---
   /**
    * Stat — large metric display with label.
    *
    * Props:
    *   value: string — the metric value (e.g., "98%", "12s")
    *   label: string — description of the metric
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import Heading from './Heading.astro';
   import Label from './Label.astro';

   interface Props {
     value: string;
     label: string;
     class?: string;
   }

   const { value, label, class: className } = Astro.props;
   ---

   <div class={cn('flex flex-col space-y-2', className)}>
     <Heading level={3} class="text-accent">{value}</Heading>
     <Label>{label}</Label>
   </div>
   ```

**Verification:**
- Create a temporary file `src/pages/stat-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import Stat from '../components/ui/Stat.astro';
  ---
  <BaseLayout title="Stat Test">
    <main class="max-w-4xl mx-auto py-26 px-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <Stat value="98%" label="Uptime" />
        <Stat value="12s" label="Avg Dwell Time" />
        <Stat value="2.4k" label="Daily Visitors" />
      </div>
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/stat-test` and confirm:
  1. Each stat shows a large brass-colored value (display-md size).
  2. Below each value is a small uppercase mono label.
  3. The three stats are in a responsive grid (1 column on mobile, 3 on desktop).
- **Delete `src/pages/stat-test.astro` after verification.**

---

### TASK 5 — ProjectCard Component

**Objective:** Create the core portfolio card component. This displays a project thumbnail (image or video), category label, title, and tech stack. It will be used in the portfolio grid on the homepage and portfolio page.

**Steps:**

1. Create the file `src/components/ui/ProjectCard.astro` with this exact content:
   ```astro
   ---
   /**
    * ProjectCard — portfolio project tile.
    *
    * Props:
    *   href: string — link to project detail page
    *   image: string — path to thumbnail image
    *   category: string — category label (e.g., "01 — Playgrounds")
    *   title: string — project title
    *   techStack: string[] — array of tech names
    *   aspectRatio?: 'video' | 'square' — defaults to 'video' (16:9)
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import Label from './Label.astro';
   import Heading from './Heading.astro';
   import TechStack from './TechStack.astro';

   interface Props {
     href: string;
     image: string;
     category: string;
     title: string;
     techStack: string[];
     aspectRatio?: 'video' | 'square';
     class?: string;
   }

   const {
     href,
     image,
     category,
     title,
     techStack,
     aspectRatio = 'video',
     class: className,
   } = Astro.props;

   const aspectClasses = {
     video: 'aspect-video',
     square: 'aspect-square',
   };
   ---

   <a href={href} class={cn('group block space-y-4', className)}>
     <div class={cn(
       'relative overflow-hidden bg-bg-raised border border-border transition-all duration-museum ease-museum',
       'group-hover:border-border-strong',
       aspectClasses[aspectRatio]
     )}>
       <img
         src={image}
         alt={title}
         class="w-full h-full object-cover transition-transform duration-museum ease-museum group-hover:scale-105"
         loading="lazy"
       />
     </div>

     <div class="space-y-2">
       <Label>{category}</Label>
       <Heading level={4} class="group-hover:text-accent transition-colors duration-fast ease-museum">
         {title}
       </Heading>
       <TechStack items={techStack} />
     </div>
   </a>
   ```

**Verification:**
- Create a temporary file `src/pages/projectcard-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import ProjectCard from '../components/ui/ProjectCard.astro';
  ---
  <BaseLayout title="ProjectCard Test">
    <main class="max-w-5xl mx-auto py-26 px-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <ProjectCard
          href="/projectcard-test"
          image="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop"
          category="01 — Playgrounds"
          title="Interactive Brand Activation"
          techStack={['TouchDesigner', 'OpenCV', 'Kinect']}
        />
        <ProjectCard
          href="/projectcard-test"
          image="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop"
          category="02 — Living Worlds"
          title="Audio-Reactive Façade"
          techStack={['vvvv', 'DMX', 'LED']}
          aspectRatio="square"
        />
      </div>
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/projectcard-test` and confirm:
  1. Two cards displayed in a responsive grid (1 column on mobile, 2 on desktop).
  2. First card: 16:9 aspect ratio image, label, title, tech badges.
  3. Second card: square aspect ratio image, label, title, tech badges.
  4. Hovering a card: image scales up slightly (scale-105), border brightens, title turns brass.
  5. All transitions are smooth (500ms, museum easing).
  6. The entire card is clickable (it's an `<a>` tag).
- **Delete `src/pages/projectcard-test.astro` after verification.**

---

### TASK 6 — VideoPlayer Component (React Island)

**Objective:** Create a custom minimal video player with hover-to-play behavior and custom controls. This is a React island that hydrates only when visible. It must have NO default browser controls — everything is custom-styled for the museum premium aesthetic.

**Steps:**

1. Create the file `src/components/interactive/VideoPlayer.tsx` with this exact content:
   ```tsx
   import { useRef, useState, useEffect } from 'react';

   interface VideoPlayerProps {
     src: string;
     poster?: string;
     autoPlay?: boolean;
     muted?: boolean;
     loop?: boolean;
     className?: string;
   }

   export default function VideoPlayer({
     src,
     poster,
     autoPlay = false,
     muted = true,
     loop = true,
     className = '',
   }: VideoPlayerProps) {
     const videoRef = useRef<HTMLVideoElement>(null);
     const [isPlaying, setIsPlaying] = useState(autoPlay);
     const [isMuted, setIsMuted] = useState(muted);
     const [progress, setProgress] = useState(0);
     const [showControls, setShowControls] = useState(false);

     useEffect(() => {
       const video = videoRef.current;
       if (!video) return;

       const handleTimeUpdate = () => {
         if (video.duration) {
           setProgress((video.currentTime / video.duration) * 100);
         }
       };

       video.addEventListener('timeupdate', handleTimeUpdate);
       return () => video.removeEventListener('timeupdate', handleTimeUpdate);
     }, []);

     const togglePlay = () => {
       const video = videoRef.current;
       if (!video) return;

       if (video.paused) {
         video.play();
         setIsPlaying(true);
       } else {
         video.pause();
         setIsPlaying(false);
       }
     };

     const toggleMute = () => {
       const video = videoRef.current;
       if (!video) return;

       video.muted = !video.muted;
       setIsMuted(!isMuted);
     };

     const handleMouseEnter = () => {
       setShowControls(true);
       if (autoPlay && videoRef.current?.paused) {
         videoRef.current.play();
         setIsPlaying(true);
       }
     };

     const handleMouseLeave = () => {
       setShowControls(false);
       if (autoPlay && videoRef.current && !videoRef.current.paused) {
         videoRef.current.pause();
         setIsPlaying(false);
       }
     };

     return (
       <div
         className={`relative group overflow-hidden bg-bg-raised border border-border ${className}`}
         onMouseEnter={handleMouseEnter}
         onMouseLeave={handleMouseLeave}
       >
         <video
           ref={videoRef}
           src={src}
           poster={poster}
           muted={isMuted}
           loop={loop}
           playsInline
           className="w-full h-full object-cover"
           onClick={togglePlay}
         />

         {/* Controls overlay */}
         <div
           className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
             showControls ? 'opacity-100' : 'opacity-0'
           }`}
         >
           <div className="flex items-center gap-4">
             {/* Play/Pause button */}
             <button
               onClick={togglePlay}
               className="text-white hover:text-accent transition-colors"
               aria-label={isPlaying ? 'Pause' : 'Play'}
             >
               {isPlaying ? (
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                   <rect x="6" y="4" width="4" height="16" />
                   <rect x="14" y="4" width="4" height="16" />
                 </svg>
               ) : (
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                   <polygon points="5,3 19,12 5,21" />
                 </svg>
               )}
             </button>

             {/* Progress bar */}
             <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
               <div
                 className="h-full bg-accent transition-all duration-100"
                 style={{ width: `${progress}%` }}
               />
             </div>

             {/* Mute button */}
             <button
               onClick={toggleMute}
               className="text-white hover:text-accent transition-colors"
               aria-label={isMuted ? 'Unmute' : 'Mute'}
             >
               {isMuted ? (
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                   <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" />
                   <line x1="23" y1="9" x2="17" y2="15" />
                   <line x1="17" y1="9" x2="23" y2="15" />
                 </svg>
               ) : (
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                   <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" />
                   <path d="M15.54,8.46a5,5,0,0,1,0,7.07" />
                   <path d="M19.07,4.93a10,10,0,0,1,0,14.14" />
                 </svg>
               )}
             </button>
           </div>
         </div>
       </div>
     );
   }
   ```

2. Create the file `src/components/ui/VideoPlayer.astro` with this exact content (wrapper that uses the React island):
   ```astro
   ---
   /**
    * VideoPlayer — Astro wrapper for React VideoPlayer island.
    *
    * Props:
    *   src: string — video source URL
    *   poster?: string — poster image URL
    *   autoPlay?: boolean — defaults to false
    *   muted?: boolean — defaults to true
    *   loop?: boolean — defaults to true
    *   aspectRatio?: 'video' | 'square' — defaults to 'video' (16:9)
    *   class?: string
    */
   import { cn } from '@/lib/utils';
   import VideoPlayer from '../interactive/VideoPlayer.tsx';

   interface Props {
     src: string;
     poster?: string;
     autoPlay?: boolean;
     muted?: boolean;
     loop?: boolean;
     aspectRatio?: 'video' | 'square';
     class?: string;
   }

   const {
     src,
     poster,
     autoPlay = false,
     muted = true,
     loop = true,
     aspectRatio = 'video',
     class: className,
   } = Astro.props;

   const aspectClasses = {
     video: 'aspect-video',
     square: 'aspect-square',
   };
   ---

   <div class={cn(aspectClasses[aspectRatio], className)}>
     <VideoPlayer
       client:visible
       src={src}
       poster={poster}
       autoPlay={autoPlay}
       muted={muted}
       loop={loop}
       className="w-full h-full"
     />
   </div>
   ```

**Verification:**
- Create a temporary file `src/pages/videoplayer-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import VideoPlayer from '../components/ui/VideoPlayer.astro';
  ---
  <BaseLayout title="VideoPlayer Test">
    <main class="max-w-4xl mx-auto py-26 px-6 space-y-12">
      <VideoPlayer
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        poster="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop"
      />

      <VideoPlayer
        src="https://www.w3schools.com/html/movie.mp4"
        autoPlay
        muted
        aspectRatio="square"
      />
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/videoplayer-test` and confirm:
  1. First video: 16:9 aspect ratio, shows poster image initially.
  2. Second video: square aspect ratio, auto-plays muted on load.
  3. Hovering the first video: controls fade in at the bottom (play/pause, progress bar, mute).
  4. Clicking play: video plays, progress bar updates in real-time.
  5. Clicking mute icon: toggles sound on/off.
  6. Leaving the video: controls fade out, auto-play video pauses.
  7. No default browser controls visible (no big play button, no YouTube-style UI).
  8. Check DevTools → Network: the React component only loads when the video scrolls into view (client:visible).
- **Delete `src/pages/videoplayer-test.astro` after verification.**

---

### TASK 7 — ImageGallery Component

**Objective:** Create a horizontal scroll gallery for case study images. This uses pure CSS scroll-snap for smooth, museum-like scrolling. No JavaScript required.

**Steps:**

1. Create the file `src/components/ui/ImageGallery.astro` with this exact content:
   ```astro
   ---
   /**
    * ImageGallery — horizontal scroll gallery with CSS scroll-snap.
    *
    * Props:
    *   images: { src: string; alt: string }[] — array of image objects
    *   class?: string
    */
   import { cn } from '@/lib/utils';

   interface Props {
     images: { src: string; alt: string }[];
     class?: string;
   }

   const { images, class: className } = Astro.props;
   ---

   <div class={cn('overflow-x-auto scrollbar-hide snap-x snap-mandatory', className)}>
     <div class="flex gap-6">
       {images.map((image, index) => (
         <div class="flex-shrink-0 w-[80vw] md:w-[60vw] lg:w-[40vw] snap-start">
           <img
             src={image.src}
             alt={image.alt}
             class="w-full h-auto object-cover"
             loading="lazy"
           />
         </div>
       ))}
     </div>
   </div>
   ```

**Verification:**
- Create a temporary file `src/pages/imagegallery-test.astro` with this exact content:
  ```astro
  ---
  import BaseLayout from '../layouts/BaseLayout.astro';
  import ImageGallery from '../components/ui/ImageGallery.astro';
  ---
  <BaseLayout title="ImageGallery Test">
    <main class="max-w-6xl mx-auto py-26 px-6">
      <ImageGallery
        images={[
          { src: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop', alt: 'Image 1' },
          { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop', alt: 'Image 2' },
          { src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop', alt: 'Image 3' },
          { src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=600&fit=crop', alt: 'Image 4' },
        ]}
      />
    </main>
  </BaseLayout>
  ```
- Visit `http://localhost:4321/imagegallery-test` and confirm:
  1. Images are displayed in a horizontal row.
  2. The gallery scrolls horizontally (not vertically).
  3. Each image takes up 80% of viewport width on mobile, 60% on tablet, 40% on desktop.
  4. Scrolling snaps to each image (smooth, museum-like).
  5. No scrollbar visible (scrollbar-hide utility).
  6. Images are responsive and maintain aspect ratio.
- **Delete `src/pages/imagegallery-test.astro` after verification.**

---

### TASK 8 — Molecules Showcase Page

**Objective:** Create a permanent reference page at `/molecules` that displays every molecule in one place. This page will be used for visual QA during development.

**Steps:**

1. Create the file `src/pages/molecules.astro` with this exact content:
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   import Heading from '../components/ui/Heading.astro';
   import Body from '../components/ui/Body.astro';
   import Label from '../components/ui/Label.astro';
   import SectionHeader from '../components/ui/SectionHeader.astro';
   import TechStack from '../components/ui/TechStack.astro';
   import Stat from '../components/ui/Stat.astro';
   import ProjectCard from '../components/ui/ProjectCard.astro';
   import VideoPlayer from '../components/ui/VideoPlayer.astro';
   import ImageGallery from '../components/ui/ImageGallery.astro';
   ---
   <BaseLayout title="Molecules — Design System">
     <main class="max-w-6xl mx-auto py-26 px-6 space-y-30">

       <header class="space-y-4 border-b border-border pb-12">
         <Label>Design System · Phase 3</Label>
         <Heading level={1}>Molecules</Heading>
         <Body muted>Functional compositions of atoms. Most are pure Astro; VideoPlayer is a React island.</Body>
       </header>

       <!-- SECTION HEADER -->
       <section class="space-y-12">
         <Heading level={2}>SectionHeader</Heading>

         <SectionHeader
           label="01 — Services"
           title="What I build"
           description="Interactive installations, videomapping, and museum experiences — from sensor to screen."
         />

         <SectionHeader
           label="02 — Portfolio"
           title="Selected work"
           align="center"
         />
       </section>

       <!-- TECH STACK -->
       <section class="space-y-12">
         <Heading level={2}>TechStack</Heading>

         <TechStack items={['TouchDesigner', 'OpenCV', 'ESP32', 'WLED', 'Arduino', 'Python', 'JavaScript']} />
       </section>

       <!-- STAT -->
       <section class="space-y-12">
         <Heading level={2}>Stat</Heading>

         <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
           <Stat value="98%" label="Uptime" />
           <Stat value="12s" label="Avg Dwell Time" />
           <Stat value="2.4k" label="Daily Visitors" />
         </div>
       </section>

       <!-- PROJECT CARD -->
       <section class="space-y-12">
         <Heading level={2}>ProjectCard</Heading>

         <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
           <ProjectCard
             href="/molecules"
             image="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop"
             category="01 — Playgrounds"
             title="Interactive Brand Activation"
             techStack={['TouchDesigner', 'OpenCV', 'Kinect']}
           />
           <ProjectCard
             href="/molecules"
             image="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop"
             category="02 — Living Worlds"
             title="Audio-Reactive Façade"
             techStack={['vvvv', 'DMX', 'LED']}
             aspectRatio="square"
           />
         </div>
       </section>

       <!-- VIDEO PLAYER -->
       <section class="space-y-12">
         <Heading level={2}>VideoPlayer</Heading>

         <div class="space-y-8">
           <VideoPlayer
             src="https://www.w3schools.com/html/mov_bbb.mp4"
             poster="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=450&fit=crop"
           />

           <VideoPlayer
             src="https://www.w3schools.com/html/movie.mp4"
             autoPlay
             muted
             aspectRatio="square"
           />
         </div>
       </section>

       <!-- IMAGE GALLERY -->
       <section class="space-y-12">
         <Heading level={2}>ImageGallery</Heading>

         <ImageGallery
           images={[
             { src: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop', alt: 'Image 1' },
             { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop', alt: 'Image 2' },
             { src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop', alt: 'Image 3' },
             { src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=600&fit=crop', alt: 'Image 4' },
           ]}
         />
       </section>

     </main>
   </BaseLayout>
   ```

**Verification:**
- Run `npm run build` and confirm it succeeds with no errors.
- Run `npm run dev`.
- Visit `http://localhost:4321/molecules` and confirm:
  1. The page loads without errors.
  2. All sections render: SectionHeader, TechStack, Stat, ProjectCard, VideoPlayer, ImageGallery.
  3. Every molecule looks correct (matches the individual verifications from Tasks 2–7).
  4. The layout is clean, with generous spacing between sections.
  5. No console errors.
- Visit `http://localhost:4321/atoms` (from Phase 2) and confirm it still renders correctly — Phase 3 must not have broken Phase 2.
- Visit `http://localhost:4321/` (from Phase 1) and confirm it still renders correctly — Phase 3 must not have broken Phase 1.

---

### END OF PHASE 3

**Phase 3 is complete when all eight tasks pass their verification steps.**

**Do not proceed to Phase 4 until you have explicit confirmation from the user that Phase 3 is verified and approved.**

**Do not add any components, pages, or features beyond what is listed above.** Specifically, do NOT build:
- Navigation, header, or footer (organisms — Phase 4)
- Hero section (organism — Phase 4)
- Contact form (organism — Phase 4)
- Service blocks or feature grids (organisms — Phase 4)
- Case study pages or portfolio pages (Phase 5)
- 404 page, sitemap, or any other page beyond `/atoms` and `/molecules`

**Report back with:**
1. Confirmation that all 8 tasks completed.
2. Any deviations from the instructions (there should be none).
3. Any verification failures and how they were resolved.
4. The final state of the `src/` directory tree.

## END INSTRUCTIONS FOR OPENCODE

---

### Notes for you (not for opencode):

- **Why React only for VideoPlayer:** Custom video controls require JavaScript for state management (play/pause, progress tracking, mute toggle). All other molecules can be built with pure Astro + CSS. This keeps your site fast and lightweight.
- **The VideoPlayer island uses `client:visible`:** This means React only loads when the user scrolls to the video. If you have multiple videos on a page, only the visible ones hydrate. This is crucial for performance.
- **ImageGallery is pure CSS:** Using `scroll-snap` gives us that smooth, museum-like horizontal scrolling without any JavaScript. It's lightweight and works on all modern browsers.
- **What's next (Phase 4):** Organisms — Navigation (header), Footer, Hero section, ServiceGrid (the 5 service categories), ContactForm, and maybe a StatsSection. These are full-page sections that compose molecules.

When opencode reports back that Phase 3 is verified, paste the next prompt (Phase 4: Organisms) and we continue.