import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cartas = defineCollection({
  loader: glob({ base: './src/content/cartas', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string(),
    date: z.coerce.date(),
  }),
});

export const collections = { cartas };
