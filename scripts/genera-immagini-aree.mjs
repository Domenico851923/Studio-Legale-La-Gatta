/**
 * Genera le immagini di copertina degli articoli (una per area + un fallback) in WebP.
 * Stile: blu notte, filetti oro, icona lineare dell'area, nessun testo.
 *
 * Uso:  node scripts/genera-immagini-aree.mjs
 * Output: src/assets/aree/<slug>.webp  (1200×630, ottimizzate poi da Astro in fase di build)
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const radice = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const uscita = path.join(radice, 'src/assets/aree');
fs.mkdirSync(uscita, { recursive: true });

// Percorsi delle icone letti da src/components/Icona.astro (unica fonte)
const icone = fs.readFileSync(path.join(radice, 'src/components/Icona.astro'), 'utf8');
const percorso = (nome) => {
  const m = icone.match(new RegExp(`\\n\\s+${nome}:\\s*'([^']+)'`));
  if (!m) throw new Error(`Icona non trovata: ${nome}`);
  return m[1];
};

const immagini = [
  { file: 'responsabilita-civile-e-risarcimento-danni', icona: 'danni', variante: 0 },
  { file: 'contrattualistica-e-consulenza-aziendale', icona: 'contratti', variante: 1 },
  { file: 'obbligazioni-e-diritti-reali', icona: 'chiave', variante: 2 },
  { file: 'aste-immobiliari', icona: 'martello', variante: 0 },
  { file: 'tutela-del-patrimonio', icona: 'scudo', variante: 1 },
  { file: 'recupero-crediti', icona: 'moneta', variante: 2 },
  { file: 'diritto-di-famiglia-e-successioni', icona: 'famiglia', variante: 0 },
  { file: 'giurisprudenza', icona: 'bilancia', variante: 1 }, // fallback unico
];

const L = 1200;
const A = 630;

function svg({ icona, variante }) {
  const vb = icona === 'famiglia' ? 26 : 24;
  const scala = 300 / vb;
  const cx = [820, 840, 800][variante];
  const cy = 315;
  // archi concentrici e filetti, varianti leggere per non avere immagini identiche
  const archi = [180, 240, 300, 360]
    .map((r, i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#b89b5e" stroke-opacity="${0.22 - i * 0.045}" stroke-width="1"/>`)
    .join('');
  const diagonali = Array.from({ length: 7 }, (_, i) => {
    const x = -200 + i * 90 + variante * 25;
    return `<line x1="${x}" y1="${A}" x2="${x + 420}" y2="0" stroke="#cdb382" stroke-opacity="0.05" stroke-width="1"/>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${A}" viewBox="0 0 ${L} ${A}">
  <defs>
    <linearGradient id="fondo" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1e3a5c"/>
      <stop offset="0.55" stop-color="#0f1c2e"/>
      <stop offset="1" stop-color="#0a1320"/>
    </linearGradient>
    <radialGradient id="luce" cx="${cx / L}" cy="0.5" r="0.45">
      <stop offset="0" stop-color="#2b4d75" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#2b4d75" stop-opacity="0"/>
    </radialGradient>
    <pattern id="punti" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1" fill="#cdb382" fill-opacity="0.10"/>
    </pattern>
  </defs>
  <rect width="${L}" height="${A}" fill="url(#fondo)"/>
  <rect width="${L}" height="${A}" fill="url(#luce)"/>
  <rect width="${L}" height="${A}" fill="url(#punti)"/>
  ${diagonali}
  ${archi}
  <g transform="translate(${cx - (vb * scala) / 2} ${cy - (24 * scala) / 2}) scale(${scala})">
    <path d="${percorso(icona)}" fill="none" stroke="#cdb382" stroke-width="0.7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <rect x="96" y="${A / 2 - 70}" width="2" height="140" fill="#b89b5e" fill-opacity="0.8"/>
  <rect x="96" y="${A / 2 + 90}" width="120" height="1" fill="#b89b5e" fill-opacity="0.5"/>
  <rect x="24" y="24" width="${L - 48}" height="${A - 48}" fill="none" stroke="#b89b5e" stroke-opacity="0.35" stroke-width="1"/>
</svg>`;
}

for (const img of immagini) {
  const dest = path.join(uscita, `${img.file}.webp`);
  await sharp(Buffer.from(svg(img))).webp({ quality: 80, effort: 6 }).toFile(dest);
  const kb = (fs.statSync(dest).size / 1024).toFixed(1);
  console.log(`✓ ${img.file}.webp (${kb} KB)`);
}
