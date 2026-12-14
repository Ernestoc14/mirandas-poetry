import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    section: z.enum(['escritos', 'musica', 'cinemateca', 'referencias']),
    /** Short labels shown under the title, e.g. "Opinión", "Reflexión". */
    tags: z.array(z.string()).default([]),
    /** "poema" keeps every line break exactly as written and uses the poetry layout. */
    format: z.enum(['poema', 'prosa']).default('prosa'),
    /** Path to an image in /public, e.g. "/images/vinilo.jpg". */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** Shown in the placeholder until a real image is added. */
    imageHint: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
