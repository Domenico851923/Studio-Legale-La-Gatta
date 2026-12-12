# Studio Legale Avv. Domenico La Gatta — sito web

Astro 7 + Tailwind CSS 4. Sito statico, ottimizzato per la SEO (sitemap, dati strutturati schema.org, meta Open Graph).

## Comandi

| Comando           | Azione                                   |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Server di sviluppo su http://localhost:4321 |
| `npm run build`   | Genera il sito statico in `dist/`        |
| `npm run preview` | Anteprima della build                    |

## Da completare prima della pubblicazione

1. **`src/data/site.ts`** — completare i dati ancora vuoti (data di iscrizione, C.F., polizza RC: compagnia, numero, massimale). I campi vuoti non vengono mostrati. Il numero WhatsApp è nel campo `whatsapp`.
2. **Foto** — copiare la foto in `public/images/` e impostare `foto: '/images/nome-file.jpg'` in `site.ts`.
4. **Dominio** — l'URL del sito è nella costante `SITE_URL` in `astro.config.mjs` (oggi `https://www.avvocatolagatta.it`). Cambiandola si aggiornano automaticamente sitemap, robots.txt, link canonici e QR code.
5. **Modulo contatti** — impostare `formEndpoint` in `site.ts` (es. Formspree). Finché è vuoto il modulo apre il client di posta.
6. **Privacy policy** — verificare il testo in `src/pages/privacy-policy.astro`.

## Pubblicare un nuovo articolo

Creare un file `.md` in `src/content/blog/` seguendo [automation/editorial-guidelines.md](automation/editorial-guidelines.md):

```md
---
titolo: "Titolo dell'articolo"
titoloSeo: "Titolo breve per Google"            # facoltativo: obbligatorio se il titolo supera i 60 caratteri
descrizione: "Sintesi in una o due frasi (max 260 caratteri), mostrata in pagina."
descrizioneSeo: "Meta description per Google."   # tra 140 e 155 caratteri (facoltativa se lo è già la sintesi)
data: 2026-12-15
aggiornato: 2027-01-10                         # facoltativo: data di ultimo aggiornamento
sentenza: "Cass. civ., Sez. III, 10 dicembre 2026, n. 12345"
categoria: "Responsabilità Civile e Risarcimento Danni"
tag: ["parola chiave"]
bozza: false
---

Testo dell'articolo in Markdown…
```

`categoria` deve essere una delle sette aree: `Responsabilità Civile e Risarcimento Danni`, `Contrattualistica e Consulenza Aziendale`, `Obbligazioni e Diritti Reali`, `Aste Immobiliari`, `Tutela del Patrimonio`, `Recupero Crediti`, `Diritto di Famiglia e Successioni`.

Le aree di attività (testi, servizi, FAQ, ordine) si modificano in `src/data/aree.ts`.
La build si blocca con un messaggio chiaro se il titolo per Google supera i 60 caratteri o se la meta description non è tra 140 e 155.
L'articolo compare automaticamente nella sitemap, nel blog, in home (ultimi 3) e nella pagina dell'area corrispondente.

## Automazione editoriale

La cartella `automation/` contiene l'occorrente per la redazione automatica degli articoli:

| File | Uso |
| --- | --- |
| `editorial-guidelines.md` | Regole tassative per scegliere, verificare e scrivere ogni articolo |
| `sources.json` | Fonti (feed RSS e pagina civile della Cassazione) con l'esito dei test |
| `processed.json` | Registro dei casi già trattati, per non elaborare due volte la stessa pronuncia |
| `stato-aree.mjs` | `node automation/stato-aree.mjs`: articoli e ultimo aggiornamento per ciascuna delle 7 aree |
| `fonti.mjs` | `node automation/fonti.mjs --verifica` controlla le fonti; senza opzioni elenca i candidati non trattati |
| `fetch-candidates.mjs` | Salva in `candidates.json` i candidati nuovi e lo stato delle 7 aree |
| `run-daily.sh` | Esecuzione giornaliera con `claude -p`, build, commit e push: istruzioni in `automation/README-automazione.md` |
