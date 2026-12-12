/**
 * Stato editoriale delle 7 aree: numero di articoli e data dell'ultimo articolo per ciascuna,
 * ordinate dalla più indietro (meno articoli, poi aggiornata da più tempo).
 *
 *   node automation/stato-aree.mjs          tabella leggibile
 *   node automation/stato-aree.mjs --json   formato JSON (per l'automazione)
 */
import fs from 'node:fs';
import path from 'node:path';

const radice = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const cartella = path.join(radice, 'src/content/blog');

// Le 7 aree, lette dallo schema dei contenuti (unica fonte)
const schema = fs.readFileSync(path.join(radice, 'src/content.config.ts'), 'utf8');
const aree = [...schema.match(/categoria: z\.enum\(\[([\s\S]*?)\]\)/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);

const stato = Object.fromEntries(aree.map((a) => [a, { area: a, articoli: 0, ultimo: null, slug: [] }]));
for (const f of fs.readdirSync(cartella).filter((f) => f.endsWith('.md'))) {
  const fm = fs.readFileSync(path.join(cartella, f), 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  if (/^bozza:\s*true/m.test(fm)) continue;
  const categoria = fm.match(/^categoria:\s*"?([^"\n]+)"?/m)?.[1];
  const data = (fm.match(/^aggiornato:\s*(\S+)/m) ?? fm.match(/^data:\s*(\S+)/m))?.[1];
  if (!stato[categoria]) continue;
  const s = stato[categoria];
  s.articoli++;
  s.slug.push(f.replace(/\.md$/, ''));
  if (!s.ultimo || data > s.ultimo) s.ultimo = data;
}

const oggi = new Date();
const elenco = Object.values(stato)
  .map((s) => ({ ...s, giorniDallUltimo: s.ultimo ? Math.floor((oggi - new Date(s.ultimo)) / 864e5) : null }))
  .sort((a, b) => a.articoli - b.articoli || (a.ultimo ?? '').localeCompare(b.ultimo ?? ''));

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ generato: oggi.toISOString(), priorita: elenco.map((e) => e.area), aree: elenco }, null, 2));
} else {
  console.log('Priorità  Articoli  Ultimo       Area');
  elenco.forEach((e, i) =>
    console.log(`${String(i + 1).padStart(5)}     ${String(e.articoli).padStart(5)}    ${(e.ultimo ?? 'mai').padEnd(10)}   ${e.area}`),
  );
  console.log(`\nArea da privilegiare oggi: ${elenco[0].area}`);
}
