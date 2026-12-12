import type { ImageMetadata } from 'astro';
import type { CollectionEntry } from 'astro:content';
import { areaPerTitolo } from './aree';

/**
 * Immagini di copertina per area (src/assets/aree/<slug-area>.webp) + fallback unico (giurisprudenza.webp).
 * Rigenerabili con: node scripts/genera-immagini-aree.mjs
 */
const file = import.meta.glob<{ default: ImageMetadata }>('../assets/aree/*.webp', { eager: true });
const perNome = (nome: string) => file[`../assets/aree/${nome}.webp`]?.default;

export const immagineFallback = perNome('giurisprudenza')!;

/** Soggetto raffigurato in ciascuna immagine, usato per comporre un alt descrittivo */
export const soggettoImmagine: Record<string, string> = {
  'responsabilita-civile-e-risarcimento-danni': 'uno scudo',
  'contrattualistica-e-consulenza-aziendale': 'un documento contrattuale',
  'obbligazioni-e-diritti-reali': 'una chiave',
  'aste-immobiliari': 'un martelletto d’asta',
  'tutela-del-patrimonio': 'uno scudo con segno di spunta',
  'recupero-crediti': 'una moneta',
  'diritto-di-famiglia-e-successioni': 'le sagome di una famiglia',
  giurisprudenza: 'una bilancia della giustizia',
};

export function immagineCategoria(categoria: string): { src: ImageMetadata; slug: string } {
  const area = areaPerTitolo(categoria);
  const src = area ? perNome(area.slug) : undefined;
  return src && area ? { src, slug: area.slug } : { src: immagineFallback, slug: 'giurisprudenza' };
}

/** Copertina dell'articolo: immagine indicata nel frontmatter, altrimenti quella della sua area. */
export function copertinaArticolo(articolo: CollectionEntry<'blog'>): { src: ImageMetadata; alt: string } {
  const { immagine, immagineAlt, categoria, titolo } = articolo.data;
  const daCategoria = immagineCategoria(categoria);
  const src = immagine ?? daCategoria.src;
  const alt =
    immagineAlt ??
    `Illustrazione per l’articolo “${titolo}”: ${soggettoImmagine[daCategoria.slug]} in oro su fondo blu notte, simbolo dell’area ${categoria}`;
  return { src, alt };
}
