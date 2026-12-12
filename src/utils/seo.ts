/** Regole SEO per gli articoli del blog, usate sia nella validazione dei contenuti sia nei template. */
export const SEO = {
  titoloMax: 60,
  descrizioneMin: 140,
  descrizioneMax: 155,
};

const SUFFISSI = [' | Avv. Domenico La Gatta', ' | Avv. La Gatta', ''];

/**
 * Titolo per Google: parte da `titoloSeo` (se presente) o dal titolo dell'articolo e aggiunge
 * il nome dello studio nella forma più lunga che resta entro 60 caratteri.
 * Restituisce null se nemmeno il titolo da solo rientra nel limite.
 */
export function titoloSeoArticolo(titolo: string, titoloSeo?: string): string | null {
  const base = (titoloSeo ?? titolo).trim();
  for (const s of SUFFISSI) {
    if ((base + s).length <= SEO.titoloMax) return base + s;
  }
  return null;
}

export const descrizioneSeoValida = (d: string) => d.length >= SEO.descrizioneMin && d.length <= SEO.descrizioneMax;
