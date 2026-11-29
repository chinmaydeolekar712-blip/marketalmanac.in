import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const resource = z.object({
  title: z.string(),
  url: z.url(),
  language: z.enum(['English', 'Hindi']).optional(),
  format: z.enum(['Video', 'Playlist']).optional(),
  group: z.string().optional(),
  difficulty: z.string().optional(),
  price: z.string().optional(),
  description: z.string().optional(),
});

const subjects = defineCollection({
  loader: file('src/data/subjects.json'),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    order: z.number().default(0),
  }),
});

const topics = defineCollection({
  loader: glob({ base: './src/content/topics', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    subject: reference('subjects'),
    order: z.number().default(0),
    description: z.string().optional(),
    resources: z.array(resource).default([]),
  }),
});

export const collections = { subjects, topics };
