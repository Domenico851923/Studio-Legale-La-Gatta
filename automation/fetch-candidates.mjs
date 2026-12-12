/**
 * Raccolta giornaliera: legge le fonti attive (RSS/XML e pagine web), esclude i casi già presenti in
 * processed.json e salva in automation/candidates.json i candidati nuovi insieme allo stato delle 7 aree.
 *
 *   node automation/fetch-candidates.mjs
 *
 * Esce con codice 1 solo se nessuna fonte risponde.
 */
import fs from 'node:fs';
import path from 'node:path';
import { DIR, config, raccogliCandidati, statoAree, GIORNI } from './lib.mjs';

const MAX_CANDIDATI = 200; // limite per contenere la lunghezza del prompt

const aree = statoAree();
const { candidati, errori } = await raccogliCandidati(GIORNI);

const uscita = {
  generato: new Date().toISOString(),
  finestraGiorni: GIORNI,
  statoAree: {
    descrizione: 'Aree ordinate dalla più indietro (meno articoli, poi aggiornata da più tempo): la prima è da privilegiare.',
    priorita: aree.map((a) => a.area),
    aree: aree.map(({ area, articoli, ultimo, giorniDallUltimo, slug }) => ({ area, articoli, ultimo, giorniDallUltimo, slug })),
  },
  fontiInterrogate: config.fonti.length,
  fontiConErrori: errori,
  totaleCandidati: candidati.length,
  candidati: candidati.slice(0, MAX_CANDIDATI).map(({ titolo, url, data, sommario, estremi, fonte, primaria, areeFonte }) => ({
    titolo,
    url,
    data,
    fonte,
    primaria,
    areeFonte,
    ...(estremi ? { estremi } : {}),
    sommario,
  })),
};

fs.writeFileSync(path.join(DIR, 'candidates.json'), JSON.stringify(uscita, null, 2) + '\n');

console.log(`Stato aree (priorità): ${aree.map((a) => `${a.area} [${a.articoli}]`).join(' · ')}`);
console.log(`Candidati nuovi: ${candidati.length} (salvati ${uscita.candidati.length}) in automation/candidates.json`);
if (errori.length) console.log(`Fonti con errori: ${errori.join('; ')}`);
if (errori.length === config.fonti.length) {
  console.error('Nessuna fonte raggiungibile.');
  process.exit(1);
}
