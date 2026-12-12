/**
 * Legge le fonti di automation/sources.json e restituisce i candidati non ancora trattati.
 *
 *   node automation/fonti.mjs --verifica     controlla che ogni fonte risponda e restituisca contenuti puliti
 *   node automation/fonti.mjs                 elenca i candidati (ultimi 60 giorni) non presenti in processed.json
 *   node automation/fonti.mjs --json          come sopra, in formato JSON (per l'automazione)
 *
 * Nessuna dipendenza esterna (Node 18+).
 */
import fs from 'node:fs';
import path from 'node:path';

const dir = path.dirname(new URL(import.meta.url).pathname);
const config = JSON.parse(fs.readFileSync(path.join(dir, 'sources.json'), 'utf8'));
const registro = JSON.parse(fs.readFileSync(path.join(dir, 'processed.json'), 'utf8'));
const args = new Set(process.argv.slice(2));
const GIORNI = 60;

const entita = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', agrave: 'à', egrave: 'è', eacute: 'é', igrave: 'ì', ograve: 'ò', ugrave: 'ù' };
const pulisci = (s = '') =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/gi, (m, n) => entita[n.toLowerCase()] ?? m)
    .replace(/\s+/g, ' ')
    .trim();

/** Normalizza gli estremi per riconoscere la stessa pronuncia citata in modi diversi (es. "n. 31562/2026") */
export function chiaveEstremi(testo = '') {
  const num = testo.match(/\bn(?:r)?\.?\s*(\d{3,6})/i);
  if (!num) return null;
  const dopo = testo.slice(num.index + num[0].length);
  const anno = dopo.match(/^\s*\/\s*((?:19|20)\d{2})/)?.[1] ?? testo.match(/\b((?:19|20)\d{2})\b/g)?.at(-1);
  return anno ? `${num[1]}/${anno}` : num[1];
}

async function scarica(url) {
  const r = await fetch(url, { headers: { 'User-Agent': config.userAgent, Accept: '*/*' }, signal: AbortSignal.timeout(25000) });
  return { status: r.status, testo: await r.text() };
}

function leggiRss(xml) {
  const blocchi = xml.match(/<item[\s>][\s\S]*?<\/item>/g) ?? xml.match(/<entry[\s>][\s\S]*?<\/entry>/g) ?? [];
  const campo = (b, tag) => pulisci(b.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`))?.[1]);
  return blocchi.map((b) => ({
    titolo: campo(b, 'title'),
    url: campo(b, 'link') || b.match(/<link[^>]*href="([^"]+)"/)?.[1] || '',
    data: new Date(campo(b, 'pubDate') || campo(b, 'updated') || campo(b, 'dc:date') || 0),
    sommario: campo(b, 'description').slice(0, 300),
  }));
}

function leggiCassazione(html) {
  // Ogni pronuncia è una "card-news": pill (Civile/Penale), card-category (sezione), h3 > a (estremi + link), p (materia e massima)
  const out = [];
  for (const card of html.split('class="card-news').slice(1)) {
    const tipo = pulisci(card.match(/class="pill[^"]*">([\s\S]*?)<\/div>/)?.[1]);
    const sezione = pulisci(card.match(/class="card-category">([\s\S]*?)<\/span>/)?.[1]);
    const link = card.match(/<h3[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    if (tipo !== 'Civile' || /tributaria|lavoro/i.test(sezione) || !link) continue;
    const estremi = pulisci(link[2]);
    if (!/^(Sentenz|Ordinanz)/i.test(estremi)) continue;
    const d = estremi.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    const materia = pulisci((card.match(/<p class="mb-3">([\s\S]*?)(?:<!--|<\/p>)/)?.[1] ?? '')).slice(0, 300);
    out.push({
      titolo: `Cass. civ., ${sezione}, ${estremi}`,
      url: new URL(link[1], 'https://www.cortedicassazione.it').toString(),
      data: d ? new Date(`${d[3]}-${d[2].padStart(2, '0')}-${d[1].padStart(2, '0')}`) : new Date(0),
      sommario: materia,
      estremi,
    });
  }
  return out;
}

async function leggiFonte(f) {
  const { status, testo } = await scarica(f.url);
  if (status !== 200) throw new Error(`HTTP ${status}`);
  const elementi = f.tipo === 'html-cassazione' ? leggiCassazione(testo) : leggiRss(testo);
  return elementi.filter((e) => e.titolo && e.url);
}

const giaTrattato = (e) => {
  const chiave = chiaveEstremi(e.estremi ?? `${e.titolo} ${e.sommario}`);
  return registro.elementi.some(
    (p) => p.url === e.url || (chiave && p.estremi && chiaveEstremi(p.estremi) === chiave) || p.titoloFonte === e.titolo,
  );
};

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

// Raccolta candidati
const limite = Date.now() - GIORNI * 864e5;
const candidati = [];
const errori = [];
for (const f of config.fonti) {
  try {
    for (const e of await leggiFonte(f)) {
      if (+e.data && +e.data < limite) continue;
      if (giaTrattato(e)) continue;
      candidati.push({ ...e, data: +e.data ? e.data.toISOString().slice(0, 10) : null, fonte: f.id, primaria: !!f.primaria, priorita: f.priorita, areeFonte: f.aree });
    }
  } catch (err) {
    errori.push(`${f.id}: ${err.message}`);
  }
}
// rimuove doppioni (stesso URL)
const unici = [...new Map(candidati.map((c) => [c.url, c])).values()].sort(
  (a, b) => (b.data ?? '').localeCompare(a.data ?? '') || a.priorita - b.priorita,
);

if (args.has('--json')) {
  console.log(JSON.stringify({ generato: new Date().toISOString(), candidati: unici, errori }, null, 2));
} else {
  for (const c of unici) console.log(`${c.data ?? '    —     '}  [${c.fonte}]  ${c.titolo}\n            ${c.url}`);
  console.log(`\n${unici.length} candidati non ancora trattati (ultimi ${GIORNI} giorni).`);
  if (errori.length) console.log(`Fonti non raggiungibili: ${errori.join('; ')}`);
}
