import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/blog',
    // Drop the language folder so URLs stay /blog/<slug> and /en/blog/<slug>
    generateId: ({ entry }) => entry.replace(/^(es|en)\//, '').replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lang: z.enum(['es', 'en']).default('es'),
    translationKey: z.string().optional(),
    pillar: z.enum(['agencias', 'gohighlevel', 'gratis', 'open-source']),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
