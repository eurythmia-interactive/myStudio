import type { es } from './es';

type TranslationKey = keyof typeof es;

export const en: Record<TranslationKey, string> = {
  // ── Meta / page titles ──────────────────────────────────
  'meta.homeTitle': 'Studio — Creative Technologist',
  'meta.workTitle': 'Work — Studio',
  'meta.servicesTitle': 'Services — Studio',
  'meta.aboutTitle': 'About — Studio',
  'meta.contactTitle': 'Contact — Studio',
  'meta.notFoundTitle': '404 — Page Not Found',

  // ── Navigation ──────────────────────────────────────────
  'nav.logo': 'Studio',
  'nav.work': 'Work',
  'nav.services': 'Services',
  'nav.about': 'About us',
  'nav.contact': 'Contact',

  // ── Footer ──────────────────────────────────────────────
  'footer.tagline': 'Creative technology for agencies, museums and brands — from sensor to screen.',
  'footer.navigate': 'Navigate',
  'footer.connect': 'Connect',
  'footer.rights': 'All rights reserved.',
  'footer.privacy': 'Privacy',

  // ── Hero ────────────────────────────────────────────────
  'hero.label': 'Creative Technology · CDMX',
  'hero.title': 'We make spaces respond.',
  'hero.subtitle': 'Interactive installations, videomapping and museum experiences — from sensor to screen.',
  'hero.cta': 'Explore our work',
  'hero.scroll': 'Scroll',

  // ── Capabilities Grid ───────────────────────────────────
  'capabilities.label': 'What We Do',
  'capabilities.title': 'Capabilities',
  'capabilities.01.title': 'Playgrounds',
  'capabilities.01.description': 'Interactive installations that turn spaces into experiences',
  'capabilities.02.title': 'Living Worlds',
  'capabilities.02.description': 'Immersive environments that respond to presence',
  'capabilities.03.title': 'Light & Motion',
  'capabilities.03.description': 'Kinetic sculptures and responsive lighting systems',
  'capabilities.04.title': 'Phygital',
  'capabilities.04.description': 'Where physical meets digital in seamless harmony',
  'capabilities.05.title': 'Pitch to Proof',
  'capabilities.05.description': 'Rapid prototyping and technical validation',
  'capabilities.06.title': 'View All Work',
  'capabilities.06.description': 'Explore the complete portfolio',
  'capabilities.explore': 'Explore',

  // ── Process ─────────────────────────────────────────────
  'process.label': 'How We Work',
  'process.title': 'Process',
  'process.description': 'A proven approach refined over dozens of installations. Every project follows this path, adapted to your specific needs and constraints.',
  'process.01.title': 'Listen',
  'process.01.description': 'Every project starts with understanding your audience, space, and goals. We dig deep into the context before proposing solutions.',
  'process.02.title': 'Prototype',
  'process.02.description': 'Working demos over renderings. Real data over assumptions. We build quick prototypes to test ideas and validate feasibility.',
  'process.03.title': 'Build',
  'process.03.description': 'From napkin sketch to deployment-ready experience. We handle the full stack: electronics, code, visuals, and integration.',
  'process.04.title': 'Deliver',
  'process.04.description': 'Calm opening nights. When failure is not an option, experience is the feature. We engineer for reliability and uptime.',

  // ── Stats ───────────────────────────────────────────────
  'stats.label': 'Impact',
  'stats.title': 'By the Numbers',
  'stats.description': 'Quantifying the value of interactive experiences. These numbers represent real outcomes from real projects.',
  'stats.01.value': '18+',
  'stats.01.label': 'Months',
  'stats.01.description': 'Longest continuous installation runtime',
  'stats.02.value': '340%',
  'stats.02.label': 'Increase',
  'stats.02.description': 'Average dwell time increase',
  'stats.03.value': '15+',
  'stats.03.label': 'Countries',
  'stats.03.description': 'Where our work has been deployed',
  'stats.04.value': '99.7%',
  'stats.04.label': 'Uptime',
  'stats.04.description': 'Average across all installations',

  // ── CTA Section ─────────────────────────────────────────
  'cta.title': 'Ready to create something extraordinary?',
  'cta.description': 'Let\'s discuss your next project. Whether you have a clear vision or just a spark of an idea, we\'re here to help bring it to life.',
  'cta.primary': 'Start a Conversation',
  'cta.secondary': 'View Portfolio',
  'cta.location': 'Based in Mexico City · Available worldwide · Response within 24 hours',

  // ── Contact Form ────────────────────────────────────────
  'contactForm.label': '03 — Contact',
  'contactForm.title': 'Let\'s build something',
  'contactForm.description': 'Have a project in mind? Tell me about it.',
  'contactForm.nameLabel': 'Name',
  'contactForm.namePlaceholder': 'Your name',
  'contactForm.emailLabel': 'Email',
  'contactForm.emailPlaceholder': 'you@company.com',
  'contactForm.messageLabel': 'Message',
  'contactForm.messagePlaceholder': 'Tell me about your project...',
  'contactForm.projectTypeLabel': 'Project type',
  'contactForm.projectTypePlaceholder': 'Select an option',
  'contactForm.projectType.activaciones': 'Interactive activations',
  'contactForm.projectType.mundos': 'Immersive worlds',
  'contactForm.projectType.electronica': 'Electronics & light',
  'contactForm.projectType.phygital': 'Phygital software',
  'contactForm.projectType.direccion': 'Technical direction',
  'contactForm.projectType.otro': 'Other / Not sure',
  'contactForm.timelineLabel': 'Timeline',
  'contactForm.timelinePlaceholder': 'When do you need to start?',
  'contactForm.timeline.urgent': 'Less than 1 month',
  'contactForm.timeline.short': '1-3 months',
  'contactForm.timeline.medium': '3-6 months',
  'contactForm.timeline.flexible': 'Flexible / Exploring',
  'contactForm.budgetLabel': 'Estimated budget',
  'contactForm.budgetPlaceholder': 'Select a range',
  'contactForm.budget.100k': 'Less than $100k MXN',
  'contactForm.budget.100-300k': '$100k - $300k MXN',
  'contactForm.budget.300-800k': '$300k - $800k MXN',
  'contactForm.budget.800k+': 'More than $800k MXN',
  'contactForm.budget.tbd': 'To be defined',
  'contactForm.privacyLabel': 'I accept the privacy policy',
  'contactForm.privacyLink': '/en/privacy',
  'contactForm.submit': 'Send Message',

  // ── About Page ──────────────────────────────────────────
  'about.label': 'Studio',
  'about.title': 'We make spaces respond.',
  'about.intro': 'A façade that pulses with the music. A museum exhibit that wakes up when a visitor approaches. A brand stand people line up around the block to try. We\'ve spent our career building the layer where the physical and digital meet — and making it survive contact with real audiences.',
  'about.background.title': 'Background',
  'about.background.p1': 'As Director of Interactive BTL at an advertising agency, we owned the whole chain: concept, electronics, code, visuals, and the moment the doors open. That\'s our difference. We\'re not a developer who dabbles in hardware, or an artist who outsources the engineering. We take a project from a napkin sketch and a breadboard to a polished, deployment-ready experience.',
  'about.background.p2': 'After years and dozens of installations, our real product is a calm opening night: the tracking doesn\'t drop, the network holds, the show runs. When failure is not an option, experience is the feature.',
  'about.philosophy.title': 'Philosophy',
  'about.philosophy.01.label': 'Reliability Over Novelty',
  'about.philosophy.01.text': 'The most impressive installation is worthless if it crashes during opening night. We engineer for uptime, not just wow factor.',
  'about.philosophy.02.label': 'Simplicity Over Complexity',
  'about.philosophy.02.text': 'The best interactions feel effortless. We hide the complexity behind intuitive, responsive experiences that anyone can engage with.',
  'about.philosophy.03.label': 'Collaboration Over Silos',
  'about.philosophy.03.text': 'Great experiences require great teams. We work closely with designers, producers, and clients to ensure the technical vision aligns with the creative vision.',
  'about.approach.title': 'Approach',
  'about.approach.p1': 'Every project starts with listening. We need to understand your audience, your space, your goals, and your constraints. From there, we design the technical architecture, prototype the core interaction, and iterate until it feels right.',
  'about.approach.p2': 'We believe in working prototypes over renderings, real data over assumptions, and calm deployments over heroic fixes. Our goal is to make the technology disappear, leaving only the experience.',
  'about.cta.title': 'Planning something ambitious?',
  'about.cta.description': 'Let\'s talk about how we can help.',
  'about.cta.button': 'Get in Touch',

  // ── Services Page ───────────────────────────────────────
  'services.label': 'Services',
  'services.title': 'What we build',
  'services.description': 'Five core capabilities — from concept to deployment. Each service is tailored to your specific needs and can be combined for comprehensive solutions.',
  'services.01.title': 'Playgrounds & Activations',
  'services.01.description': 'Interactive installations that turn passersby into participants.',
  'services.01.details': 'Gesture-driven brand stands, reactive floors and walls, computer-vision games for BTL campaigns. We build experiences that stop foot traffic and create shareable moments.',
  'services.02.title': 'Living Worlds',
  'services.02.description': 'Videomapping & real-time visuals that make architecture breathe.',
  'services.02.details': 'Audio-reactive façades, immersive rooms, generative environments synced to sound and light. We transform static spaces into living, breathing experiences.',
  'services.03.title': 'Light, Motion & Matter',
  'services.03.description': 'Custom electronics built to survive the public.',
  'services.03.details': 'Synchronized LED systems, museum exhibit triggers, kinetic mechanisms, bespoke sensor hardware. We build hardware that runs 24/7 without failure.',
  'services.04.title': 'Screens That Touch Back',
  'services.04.description': 'Phygital interfaces: where hardware meets the web.',
  'services.04.details': 'Interactive kiosks, second-screen experiences, live data dashboards connected to physical installations. We bridge the gap between physical and digital.',
  'services.05.title': 'From Pitch to Proof',
  'services.05.description': 'Technical direction & rapid prototyping for agencies.',
  'services.05.details': 'Working demos that win RFPs, feasibility audits, show-control design, and "rescue missions" for installations that keep failing. We turn concepts into reality.',
  'services.coreTech': 'Core Technologies',
  'services.discussProject': 'Discuss Project',

  // ── Featured Projects (homepage section) ────────────────
  'featured.label': '02 — Work',
  'featured.title': 'Selected projects',
  'featured.description': 'A sample of interactive installations, videomapping, and museum experiences.',

  // ── Work / Portfolio Page ───────────────────────────────
  'work.label': 'Portfolio',
  'work.title': 'Selected work',
  'work.description': 'A catalog of interactive installations, videomapping, and museum experiences.',

  // ── Filter Bar ──────────────────────────────────────────
  'filter.all': 'All',

  // ── Work Detail / Project Page ──────────────────────────
  'workDetail.client': 'Client',
  'workDetail.year': 'Year',
  'workDetail.techStack': 'Tech Stack',
  'workDetail.challenge': 'The Challenge',
  'workDetail.solution': 'The Solution',
  'workDetail.outcome': 'The Outcome',
  'workDetail.venue': 'Venue',
  'workDetail.city': 'City',
  'workDetail.runDuration': 'Run Duration',
  'workDetail.reliability': 'What could have failed and how we prevented it',
  'workDetail.credits': 'Credits',

  // ── 404 Page ────────────────────────────────────────────
  'notFound.label': 'Error 404',
  'notFound.title': 'Page not found.',
  'notFound.description': 'The page you\'re looking for doesn\'t exist or has been moved. Let\'s get you back on track.',
  'notFound.button': 'Back to Home',

  // ── Privacy Page ────────────────────────────────────────
  'meta.privacyTitle': 'Privacy — Studio',
  'privacy.label': 'Privacy',
  'privacy.title': 'Privacy Policy',
  'privacy.intro.title': 'Introduction',
  'privacy.intro.text': 'We respect your privacy. This page describes how we handle information when you interact with our site.',
  'privacy.data.title': 'Data We Collect',
  'privacy.data.text': 'When you contact us through the form, we collect your name, email, and message. We use this information solely to respond to your inquiry. We do not share your data with third parties.',
  'privacy.contact.title': 'Contact',
  'privacy.contact.text': 'If you have questions about this policy or how we handle your data, write to us at hello@studio.com.',
  'privacy.rights.title': 'Your Rights',
  'privacy.rights.text': 'You can request access, correction, or deletion of your data at any time. We will respond within 30 days.',

  // ── Contact Page ────────────────────────────────────────
  'contactPage.label': 'Contact',
  'contactPage.title': 'Let\'s build something.',
  'contactPage.description': 'Have a project in mind? Tell us about it. We\'re always open to discussing new opportunities, creative ideas, or chances to be part of your vision.',
  'contactPage.emailLabel': 'Email',
  'contactPage.locationLabel': 'Location',
  'contactPage.locationValue': 'Mexico City, Mexico',
  'contactPage.locationNote': 'Available for remote work worldwide',
  'contactPage.socialLabel': 'Social',

  // ── Theme Toggle ─────────────────────────────────────────
  'theme.toLight': 'Switch to light mode',
  'theme.toDark': 'Switch to dark mode',

  // ── Showreel ────────────────────────────────────────────
  'showreel.label': 'Our work in action',
  'showreel.title': 'Experiences that respond',

  // ── Studio Strip ────────────────────────────────────────
  'studioStrip.label': 'The Studio',
  'studioStrip.title': 'Creative technology with a human approach',
  'studioStrip.description': 'We combine technical expertise with creative sensitivity. Every project is a collaboration — from concept to deployment.',
  'studioStrip.cta': 'Meet the studio',

  // ── Navigation CTA ───────────────────────────────────────
  'nav.cta': 'Start a Project',
};
