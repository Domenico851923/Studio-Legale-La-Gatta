/**
 * Avvisa Make (webhook) che un articolo è online, così gli scenari lo condividono su Facebook e LinkedIn.
 *
 *   node automation/notifica-social.mjs <slug>             invia subito
 *   node automation/notifica-social.mjs <slug> --attendi   attende che la pagina risponda 200 (max 10 minuti), poi invia
 *   node automation/notifica-social.mjs <slug> --prova     invia con "prova": true (per far riconoscere i campi a Make;
 *                                                           negli scenari un filtro deve scartare prova = true)
 *   node automation/notifica-social.mjs <slug> --mostra    stampa i dati senza inviare nulla
 *   node automation/notifica-social.mjs --test             invia dati fittizi riconoscibili con "prova": true
 *                                                           (verifica che entrambi gli scenari ricevano il payload)
 *
 * Indirizzi dei webhook: automation/social-webhooks.env (escluso da git) oppure variabili d'ambiente
 *   MAKE_WEBHOOK_FACEBOOK=https://hook.eu1.make.com/...
 *   MAKE_WEBHOOK_LINKEDIN=https://hook.eu1.make.com/...
 * Un indirizzo vuoto o assente viene saltato. Esce con 1 se un invio fallisce.
 */
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.dirname(new URL(import.meta.url).pathname);
const RADICE = path.resolve(DIR, '..');
const SITO = 'https://www.avvocatolagatta.it';

const args = process.argv.slice(2);
const opzioni = new Set(args.filter((a) => a.startsWith('--')));
const TEST = opzioni.has('--test');
const slug = TEST ? null : args.find((a) => !a.startsWith('--'))?.replace(/\.md$/, '').split('/').pop();
if (!slug && !TEST) {
  console.error('Uso: node automation/notifica-social.mjs <slug> [--attendi] [--prova] [--mostra]');
  process.exit(2);
}

// --- Indirizzi dei webhook ---
const fileEnv = path.join(DIR, 'social-webhooks.env');
const daFile = fs.existsSync(fileEnv)
  ? Object.fromEntries(
      fs
        .readFileSync(fileEnv, 'utf8')
        .split('\n')
        .map((r) => r.trim())
        .filter((r) => r && !r.startsWith('#') && r.includes('='))
        .map((r) => [r.slice(0, r.indexOf('=')).trim(), r.slice(r.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]),
    )
  : {};
const destinazioni = [
  ['Facebook', process.env.MAKE_WEBHOOK_FACEBOOK ?? daFile.MAKE_WEBHOOK_FACEBOOK],
  ['LinkedIn', process.env.MAKE_WEBHOOK_LINKEDIN ?? daFile.MAKE_WEBHOOK_LINKEDIN],
].filter(([, url]) => url);

// --- Dati dell'articolo (frontmatter) ---
const fileArticolo = slug ? path.join(RADICE, 'src/content/blog', `${slug}.md`) : null;
if (fileArticolo && !fs.existsSync(fileArticolo)) {
  console.error(`Articolo non trovato: ${fileArticolo}`);
  process.exit(2);
}
const fm = fileArticolo ? fs.readFileSync(fileArticolo, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '' : '';
const campo = (nome) => fm.match(new RegExp(`^${nome}:\\s*"?(.*?)"?\\s*$`, 'm'))?.[1] ?? '';
const tag = (fm.match(/^tag:\s*\[(.*)\]/m)?.[1] ?? '').match(/"([^"]+)"/g)?.map((t) => t.slice(1, -1)) ?? [];
const url = slug ? `${SITO}/blog/${slug}/` : `${SITO}/`;

// Immagine di anteprima: og:image della pagina compilata (dist), se disponibile
const paginaDist = slug ? path.join(RADICE, 'dist/blog', slug, 'index.html') : '';
const immagine = slug && fs.existsSync(paginaDist)
  ? fs.readFileSync(paginaDist, 'utf8').match(/<meta property="og:image" content="([^"]+)"/)?.[1] ?? null
  : null;

const ora = new Date().toISOString().replace('T', ' ').slice(0, 16);
const dati = TEST ? {
  titolo: `[TEST TECNICO – NON PUBBLICARE] Prova webhook ${ora}`,
  descrizione: 'Messaggio di prova inviato da automation/notifica-social.mjs per verificare la ricezione dei dati in Make. Deve essere scartato dal filtro "prova = false".',
  url: `${SITO}/`,
  categoria: 'Test',
  sentenza: 'Nessuna (dati fittizi)',
  data: new Date().toISOString().slice(0, 10),
  tag: ['test'],
  hashtag: '#test',
  immagine: null,
  prova: true,
} : {
  titolo: campo('titolo'),
  descrizione: campo('descrizioneSeo') || campo('descrizione'),
  url,
  categoria: campo('categoria'),
  sentenza: campo('sentenza'),
  data: campo('data'),
  tag,
  hashtag: tag.map((t) => `#${t.replace(/[^\p{L}\p{N}]+/gu, '')}`).join(' '),
  immagine,
  prova: opzioni.has('--prova'),
};

if (opzioni.has('--mostra')) {
  console.log(JSON.stringify(dati, null, 2));
  console.log(`Destinazioni configurate: ${destinazioni.map(([n]) => n).join(', ') || 'nessuna'}`);
  process.exit(0);
}
if (destinazioni.length === 0) {
  console.log('Nessun webhook configurato (automation/social-webhooks.env): condivisione social saltata.');
  process.exit(0);
}

// --- Attesa della pubblicazione su Vercel ---
if (opzioni.has('--attendi') && !TEST) {
  const limite = Date.now() + 10 * 60 * 1000;
  let online = false;
  while (Date.now() < limite) {
    try {
      const r = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (r.ok) { online = true; break; }
    } catch { /* rete o deploy non ancora pronti */ }
    await new Promise((ok) => setTimeout(ok, 20000));
  }
  if (!online) {
    console.error(`La pagina ${url} non risulta online dopo 10 minuti: condivisione social non inviata.`);
    process.exit(1);
  }
  // breve margine perché la CDN serva ovunque la nuova versione con i meta Open Graph
  await new Promise((ok) => setTimeout(ok, 30000));
  console.log(`Pagina online: ${url}`);
}

// --- Invio ---
let errori = 0;
for (const [nome, indirizzo] of destinazioni) {
  try {
    const r = await fetch(indirizzo, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dati),
      signal: AbortSignal.timeout(30000),
    });
    const risposta = (await r.text()).slice(0, 200);
    if (r.ok) console.log(`${nome}: inviato a Make (${r.status} ${risposta})${dati.prova ? ' [PROVA]' : ''}`);
    else { errori++; console.error(`${nome}: Make ha risposto ${r.status} ${risposta}`); }
  } catch (e) {
    errori++;
    console.error(`${nome}: invio non riuscito (${e.message})`);
  }
}
process.exit(errori ? 1 : 0);
