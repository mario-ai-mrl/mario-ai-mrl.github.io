import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const metric = z.object({
  value: z.string(),
  label: z.string(),
  note: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    cardTitle: z.string().optional(),
    subtitle: z.string(),
    eyebrow: z.string(),
    summary: z.string(),
    heroMark: z.string().optional(),
    order: z.number(),
    kind: z.enum(['recommendation', 'llm', 'component']),
    theme: z.enum(['dark', 'peach', 'paper']).default('paper'),
    status: z.enum(['building', 'shipped', 'planned']).default('building'),
    statusLabel: z.string(),
    featured: z.boolean().default(false),
    draftNote: z.string().optional(),
    role: z.string(),
    period: z.string(),
    readingTime: z.string().optional(),
    stack: z.array(z.string()).default([]),
    metrics: z.array(metric).default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    video: z.string().url().optional(),
    highlights: z.array(z.string()).default([]),
    seoDescription: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    series: z.string().default('设计笔记'),
    readingTime: z.string().optional(),
    order: z.number().default(0),
    relatedProject: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

export const collections = { projects, posts };
