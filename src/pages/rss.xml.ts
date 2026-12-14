import type { APIRoute } from 'astro';
import { site as dati } from '../data/site';
import { articoliPubblicati } from '../utils/blog';

/**
 * Feed RSS 2.0 del blog "Giurisprudenza", generato in fase di build: /rss.xml
 * Articoli dal più recente; date in formato RFC 822 (es. "Sat, 12 Dec 2026 00:00:00 GMT").
 */
const TITOLO_CANALE = 'Avvocato Lagatta';

// Escape minimo e universalmente compatibile: solo &, < e > (più " negli attributi).
// Gli apostrofi restano letterali: alcuni lettori RSS non gestiscono l'entità &apos;.
const xml = (testo: string) => testo.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const articoli = await articoliPubblicati();
  const urlSito = new URL('/', site).toString();
  const urlFeed = new URL('/rss.xml', site).toString();
  const ultimaData = articoli.length
    ? new Date(Math.max(...articoli.map((a) => (a.data.aggiornato ?? a.data.data).valueOf())))
    : new Date();

  const item = articoli
    .map((a) => {
      const url = new URL(`/blog/${a.id}/`, site).toString();
      return [
        '    <item>',
        `      <title>${xml(a.data.titolo)}</title>`,
        `      <link>${xml(url)}</link>`,
        `      <guid isPermaLink="true">${xml(url)}</guid>`,
        `      <description>${xml(a.data.descrizione)}</description>`,
        `      <pubDate>${a.data.data.toUTCString()}</pubDate>`,
        `      <dc:creator>${xml(dati.avvocato)}</dc:creator>`,
        `      <category>${xml(a.data.categoria)}</category>`,
        ...a.data.tag.map((t) => `      <category>${xml(t)}</category>`),
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${xml(TITOLO_CANALE)}</title>
    <link>${xml(urlSito)}</link>
    <description>${xml(dati.descrizione)}</description>
    <language>it-IT</language>
    <copyright>${xml(`© ${new Date().getFullYear()} ${dati.nome}`)}</copyright>
    <lastBuildDate>${ultimaData.toUTCString()}</lastBuildDate>
    <atom:link href="${xml(urlFeed)}" rel="self" type="application/rss+xml" />
${item}
  </channel>
</rss>
`;

  return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
