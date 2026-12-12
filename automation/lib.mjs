/**
 * Funzioni comuni dell'automazione editoriale: lettura delle fonti, confronto con il registro,
 * raccolta dei candidati e stato delle 7 aree. Usate da fonti.mjs, stato-aree.mjs e fetch-candidates.mjs.
 * Nessuna dipendenza esterna (Node 18+).
 */
import fs from 'node:fs';
import path from 'node:path';

export const DIR = path.dirname(new URL(import.meta.url).pathname);
export const RADICE = path.resolve(DIR, '..');
export const config = JSON.parse(fs.readFileSync(path.join(DIR, 'sources.json'), 'utf8'));
export const registro = JSON.parse(fs.readFileSync(path.join(DIR, 'processed.json'), 'utf8'));
export const GIORNI = 60;

const entita = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', agrave: 'à', egrave: 'è', eacute: 'é', igrave: 'ì', ograve: 'ò', ugrave: 'ù' };
export const pulisci = (s = '') =>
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

export async function leggiFonte(f) {
  const { status, testo } = await scarica(f.url);
  if (status !== 200) throw new Error(`HTTP ${status}`);
  const elementi = f.tipo === 'html-cassazione' ? leggiCassazione(testo) : leggiRss(testo);
  return elementi.filter((e) => e.titolo && e.url);
}

export const giaTrattato = (e) => {
  const chiave = chiaveEstremi(e.estremi ?? `${e.titolo} ${e.sommario}`);
  return registro.elementi.some(
    (p) => p.url === e.url || (chiave && p.estremi && chiaveEstremi(p.estremi) === chiave) || p.titoloFonte === e.titolo,
  );
};


/** Raccoglie da tutte le fonti gli elementi degli ultimi `giorni` non ancora trattati. */
export async function raccogliCandidati(giorni = GIORNI) {
  const limite = Date.now() - giorni * 864e5;
  const candidati = [];
  const errori = [];
  for (const f of config.fonti) {
    try {
      for (const e of await leggiFonte(f)) {
        if (+e.data && +e.data < limite) continue;
        if (giaTrattato(e)) continue;
        candidati.push({
          ...e,
          data: +e.data ? e.data.toISOString().slice(0, 10) : null,
          fonte: f.id,
          primaria: !!f.primaria,
          priorita: f.priorita,
          areeFonte: f.aree,
        });
      }
    } catch (err) {
      errori.push(`${f.id}: ${err.message}`);
    }
  }
  const unici = [...new Map(candidati.map((c) => [c.url, c])).values()].sort(
    (a, b) => (b.data ?? '').localeCompare(a.data ?? '') || a.priorita - b.priorita,
  );
  return { candidati: unici, errori };
}

/** Numero di articoli e data dell'ultimo articolo per ciascuna delle 7 aree, dalla più indietro. */
export function statoAree() {
  const cartella = path.join(RADICE, 'src/content/blog');
  const schema = fs.readFileSync(path.join(RADICE, 'src/content.config.ts'), 'utf8');
  const aree = [...schema.match(/categoria: z\.enum\(\[([\s\S]*?)\]\)/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const stato = Object.fromEntries(aree.map((a) => [a, { area: a, articoli: 0, ultimo: null, slug: [] }]));
  for (const f of fs.readdirSync(cartella).filter((f) => f.endsWith('.md'))) {
    const fm = fs.readFileSync(path.join(cartella, f), 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    if (/^bozza:\s*true/m.test(fm)) continue;
    const categoria = fm.match(/^categoria:\s*"?([^"\n]+)"?/m)?.[1];
    const data = (fm.match(/^aggiornato:\s*(\S+)/m) ?? fm.match(/^data:\s*(\S+)/m))?.[1];
    const s = stato[categoria];
    if (!s) continue;
    s.articoli++;
    s.slug.push(f.replace(/\.md$/, ''));
    if (!s.ultimo || data > s.ultimo) s.ultimo = data;
  }
  const oggi = new Date();
  return Object.values(stato)
    .map((s) => ({ ...s, giorniDallUltimo: s.ultimo ? Math.floor((oggi - new Date(s.ultimo)) / 864e5) : null }))
    .sort((a, b) => a.articoli - b.articoli || (a.ultimo ?? '').localeCompare(b.ultimo ?? ''));
}
