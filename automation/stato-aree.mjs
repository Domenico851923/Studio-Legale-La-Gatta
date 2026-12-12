/**
 * Stato editoriale delle 7 aree: numero di articoli e data dell'ultimo articolo per ciascuna,
 * ordinate dalla più indietro (meno articoli, poi aggiornata da più tempo).
 *
 *   node automation/stato-aree.mjs          tabella leggibile
 *   node automation/stato-aree.mjs --json   formato JSON
 */
import { statoAree } from './lib.mjs';

const elenco = statoAree();
if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ generato: new Date().toISOString(), priorita: elenco.map((e) => e.area), aree: elenco }, null, 2));
} else {
  console.log('Priorità  Articoli  Ultimo       Area');
  elenco.forEach((e, i) =>
    console.log(`${String(i + 1).padStart(5)}     ${String(e.articoli).padStart(5)}    ${(e.ultimo ?? 'mai').padEnd(10)}   ${e.area}`),
  );
  console.log(`\nArea da privilegiare oggi: ${elenco[0].area}`);
}
