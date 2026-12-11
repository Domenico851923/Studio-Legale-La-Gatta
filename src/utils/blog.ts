import { getCollection } from 'astro:content';

/** Articoli pubblicati (esclude le bozze in produzione), dal più recente. */
export async function articoliPubblicati() {
  const tutti = await getCollection('blog', ({ data }) => (import.meta.env.PROD ? !data.bozza : true));
  return tutti.sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());
}
