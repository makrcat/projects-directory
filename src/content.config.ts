import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const experiments = defineCollection({
  loader: glob({ base: './src/content/experiments', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    thumbnail: z.string(),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*/index.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    outlink: z.string().optional(),
    repo: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    thumbnail: z.string().optional(),
    sidebar: z.enum(['default', 'experiment']).default('default'),
  }),
});

const devlogs = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: ['**/*.md', '!**/index.md'] }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    part: z.int(),
  }),
});

export const collections = { experiments, projects, devlogs };