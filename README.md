# Studio Legale Avv. Domenico La Gatta — sito web

Astro 7 + Tailwind CSS 4. Sito statico, ottimizzato per la SEO (sitemap, dati strutturati schema.org, meta Open Graph).

## Comandi

| Comando           | Azione                                   |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Server di sviluppo su http://localhost:4321 |
| `npm run build`   | Genera il sito statico in `dist/`        |
| `npm run preview` | Anteprima della build                    |

## Da completare prima della pubblicazione

1. **`src/data/site.ts`** — indirizzo, telefono, email, PEC, Ordine, P.IVA, C.F., polizza RC (tutti i valori tra `[parentesi quadre]`).
2. **Foto** — copiare la foto in `public/images/` e impostare `foto: '/images/nome-file.jpg'` in `site.ts`.
3. **Chi Sono** — completare formazione e presentazione in `src/pages/chi-sono.astro`.
4. **Dominio** — sostituire `https://www.avvocatolagatta.it` in `astro.config.mjs` e `public/robots.txt`.
5. **Modulo contatti** — impostare `formEndpoint` in `site.ts` (es. Formspree). Finché è vuoto il modulo apre il client di posta.
6. **Privacy policy** — verificare il testo in `src/pages/privacy-policy.astro`.

## Pubblicare un nuovo articolo

Creare un file `.md` in `src/content/blog/`:

```md
---
titolo: "Titolo dell'articolo"
descrizione: "Sintesi in una o due frasi (max 260 caratteri)."
data: 2026-12-15
sentenza: "Cass. civ., Sez. III, 10 dicembre 2026, n. 12345"
categoria: "Responsabilità Civile e Risarcimento Danni"
tag: ["parola chiave"]
bozza: false
---

Testo dell'articolo in Markdown…
```

`categoria` deve essere una delle quattro aree: `Diritto di Famiglia e Successioni`, `Responsabilità Civile e Risarcimento Danni`, `Contrattualistica e Recupero Crediti`, `Diritto Immobiliare e Condominiale`.
L'articolo compare automaticamente nel blog, in home (ultimi 3) e nella pagina dell'area corrispondente.
