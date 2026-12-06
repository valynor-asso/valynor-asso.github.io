import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const actualites = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/actualites' }),
  schema: z.object({
    titre: z.string(),
    date: z.coerce.date(),
    resume: z.string(),
    brouillon: z.boolean().default(false),
  }),
});

// Une page fille par mission de l'association : /association/<nom-du-fichier>/
const missions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/missions' }),
  schema: z.object({
    numero: z.number().int(),
    titre: z.string(),
    texte: z.string(),
    chapeau: z.string(),
    liens: z.array(z.object({ titre: z.string(), texte: z.string().optional(), href: z.string() })).default([]),
  }),
});

export const collections = { actualites, missions };
