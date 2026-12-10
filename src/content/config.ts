import { z, defineCollection } from 'astro:content';

const projectSchema = z.object({
  title: z.string(),
  category: z.string(),
  description: z.string(),
  image: z.string(),
  techStack: z.array(z.string()),
  client: z.string().optional(),
  year: z.number(),
  venue: z.string().optional(),
  city: z.string().optional(),
  runDuration: z.string().optional(),
  stats: z.array(z.object({
    value: z.string(),
    label: z.string(),
  })).optional(),
  challenge: z.string().optional(),
  solution: z.string().optional(),
  outcome: z.string().optional(),
  reliability: z.string().optional(),
  credits: z.array(z.object({
    name: z.string(),
    role: z.string(),
  })).optional(),
  order: z.number().default(999),
  featured: z.boolean().default(false),
});

// Spanish projects (default locale)
const projectsCollection = defineCollection({
  type: 'content',
  schema: projectSchema,
});

// English projects
const projectsEnCollection = defineCollection({
  type: 'content',
  schema: projectSchema,
});

export const collections = {
  projects: projectsCollection,
  projectsEn: projectsEnCollection,
};
