import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Collezione Blog / Giurisprudenza.
 * Ogni file .md in src/content/blog/ diventa automaticamente un articolo.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    titolo: z.string(),
    descrizione: z.string().max(260),
    data: z.coerce.date(),
    /** Estremi della pronuncia, es. "Cass. civ., Sez. Un., 11 luglio 2018, n. 18287" */
    sentenza: z.string(),
    /** Deve corrispondere a una delle aree di attività */
    categoria: z.enum([
      'Responsabilità Civile e Risarcimento Danni',
      'Contrattualistica e Consulenza Aziendale',
      'Obbligazioni e Diritti Reali',
      'Aste Immobiliari',
      'Tutela del Patrimonio',
      'Recupero Crediti',
      'Diritto di Famiglia e Successioni',
    ]),
    tag: z.array(z.string()).default([]),
    bozza: z.boolean().default(false),
  }),
});

export const collections = { blog };
