/**
 * Fonti di automation/sources.json.
 *
 *   node automation/fonti.mjs --verifica     controlla che ogni fonte risponda e restituisca contenuti puliti
 *   node automation/fonti.mjs                 elenca i candidati (ultimi 60 giorni) non presenti in processed.json
 *   node automation/fonti.mjs --json          come sopra, in formato JSON
 */
import { config, leggiFonte, raccogliCandidati, GIORNI } from './lib.mjs';

const args = new Set(process.argv.slice(2));

if (args.has('--verifica')) {
  let ko = 0;
  for (const f of config.fonti) {
    try {
      const el = await leggiFonte(f);
      const recente = el.map((e) => e.data).filter((d) => +d > 0).sort((a, b) => b - a)[0];
      const vecchio = !recente || (Date.now() - recente) / 864e5 > GIORNI;
      const sporco = el.some((e) => /<|&[a-z]+;|�/.test(e.titolo));
      const esito = el.length === 0 ? 'VUOTA' : vecchio ? 'FERMA' : sporco ? 'TESTO SPORCO' : 'OK';
      if (esito !== 'OK') ko++;
      console.log(`${esito.padEnd(12)} ${String(el.length).padStart(3)} elementi | ultimo ${recente ? recente.toISOString().slice(0, 10) : '—'} | ${f.id}`);
      if (el[0]) console.log(`             → ${el[0].titolo.slice(0, 100)}`);
    } catch (err) {
      ko++;
      console.log(`ERRORE       ${f.id}: ${err.message}`);
    }
  }
  console.log(ko ? `\n${ko} fonti da controllare.` : '\nTutte le fonti rispondono con contenuti puliti.');
  process.exit(ko ? 1 : 0);
}

const { candidati, errori } = await raccogliCandidati();
if (args.has('--json')) {
  console.log(JSON.stringify({ generato: new Date().toISOString(), candidati, errori }, null, 2));
} else {
  for (const c of candidati) console.log(`${c.data ?? '    —     '}  [${c.fonte}]  ${c.titolo}\n            ${c.url}`);
  console.log(`\n${candidati.length} candidati non ancora trattati (ultimi ${GIORNI} giorni).`);
  if (errori.length) console.log(`Fonti non raggiungibili: ${errori.join('; ')}`);
}
