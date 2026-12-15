import type { APIRoute } from 'astro';
import { aree } from '../data/aree';
import { articoliPubblicati } from '../utils/blog';

/** Sitemap XML generata in fase di build a partire dall'URL del sito (SITE_URL in astro.config.mjs). */
export const GET: APIRoute = async ({ site }) => {
  const articoli = await articoliPubblicati();
  const oggi = new Date().toISOString().slice(0, 10);
  const ultimaModifica = (a: (typeof articoli)[number]) => (a.data.aggiornato ?? a.data.data).toISOString().slice(0, 10);

  const pagine: { percorso: string; lastmod?: string; priorita: string }[] = [
    { percorso: '/', priorita: '1.0' },
    { percorso: '/chi-siamo/', priorita: '0.8' },
    { percorso: '/aree-di-attivita/', priorita: '0.8' },
    ...aree.map((a) => ({ percorso: `/aree-di-attivita/${a.slug}/`, priorita: '0.7' })),
    { percorso: '/blog/', lastmod: articoli.map(ultimaModifica).sort().at(-1), priorita: '0.7' },
    ...articoli.map((a) => ({ percorso: `/blog/${a.id}/`, lastmod: ultimaModifica(a), priorita: '0.6' })),
    { percorso: '/contatti/', priorita: '0.8' },
    { percorso: '/privacy-policy/', priorita: '0.2' },
    { percorso: '/cookie-policy/', priorita: '0.2' },
  ];

  const url = pagine
    .map(
      (p) =>
        `  <url>\n    <loc>${new URL(p.percorso, site)}</loc>\n    <lastmod>${p.lastmod ?? oggi}</lastmod>\n    <priority>${p.priorita}</priority>\n  </url>`,
    )
    .join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${url}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
