import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SEO, titoloSeoArticolo, descrizioneSeoValida } from './utils/seo';

/**
 * Collezione Blog / Giurisprudenza.
 * Ogni file .md in src/content/blog/ diventa automaticamente un articolo.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
    .object({
    titolo: z.string(),
    /** Titolo per Google (facoltativo): da usare quando il titolo dell'articolo supera i 60 caratteri */
    titoloSeo: z.string().optional(),
    /** Sintesi mostrata in pagina e nelle schede */
    descrizione: z.string().max(260),
    /** Meta description per Google (facoltativa se la sintesi è già tra 140 e 155 caratteri) */
    descrizioneSeo: z.string().optional(),
    /** Data di pubblicazione */
    data: z.coerce.date(),
    /** Data di ultimo aggiornamento (facoltativa) */
    aggiornato: z.coerce.date().optional(),
    /**
     * Immagine di copertina (facoltativa), percorso relativo al file .md,
     * es. "../../assets/aree/aste-immobiliari.webp". Se assente si usa l'immagine dell'area.
     */
    immagine: image().optional(),
    /** Testo alternativo dell'immagine (consigliato, 40–150 caratteri) */
    immagineAlt: z.string().min(20).max(150).optional(),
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
  })
    .superRefine((d, ctx) => {
      if (!titoloSeoArticolo(d.titolo, d.titoloSeo)) {
        ctx.addIssue({
          code: 'custom',
          path: ['titoloSeo'],
          message: `Il titolo supera i ${SEO.titoloMax} caratteri: aggiungi "titoloSeo" (max ${SEO.titoloMax} caratteri).`,
        });
      }
      const desc = d.descrizioneSeo ?? d.descrizione;
      if (!descrizioneSeoValida(desc)) {
        ctx.addIssue({
          code: 'custom',
          path: ['descrizioneSeo'],
          message: `La meta description deve avere tra ${SEO.descrizioneMin} e ${SEO.descrizioneMax} caratteri (ora ${desc.length}): aggiungi o correggi "descrizioneSeo".`,
        });
      }
    }),
});

export const collections = { blog };
