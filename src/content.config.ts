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

// Une page fille par soin de support : /soins-de-support/<nom-du-fichier>/
// Le nom du fichier doit correspondre à l'identifiant du soin dans SOINS (src/data/association.ts).
const soins = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/soins' }),
  schema: z.object({
    titre: z.string(),
    chapeau: z.string(),
    // Les bénéfices attendus, en une ligne chacun (encadré en haut de page)
    benefices: z.array(z.string()),
    // Niveau de preuve scientifique, affiché honnêtement : élevé, modéré ou limité
    preuve: z.object({ niveau: z.enum(['élevé', 'modéré', 'limité']), texte: z.string() }),
    liens: z.array(z.object({ titre: z.string(), texte: z.string().optional(), href: z.string() })).default([]),
  }),
});

export const collections = { actualites, missions, soins };
