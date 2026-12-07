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
    // Bloc ajouté à la page : 'contact' (moyens de nous joindre, avant le texte)
    // ou 'annuaire' (annuaire des professionnels, après le texte)
    bloc: z.enum(['contact', 'annuaire']).optional(),
    liens: z.array(z.object({ titre: z.string(), texte: z.string().optional(), href: z.string() })).default([]),
  }),
});

export const collections = { actualites, missions };
