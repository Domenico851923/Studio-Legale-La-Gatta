# Linee guida editoriali — Blog / Giurisprudenza

Istruzioni per la redazione (anche automatica) degli articoli pubblicati in `src/content/blog/`.
Ogni articolo è un file `.md` con un frontmatter YAML: la build del sito **si interrompe** se un campo obbligatorio
manca o non rispetta i limiti indicati sotto.

## 1. Nome del file

- Formato: `argomento-breve-numero-anno.md`, tutto minuscolo, parole separate da trattini, senza accenti.
- Esempio: `assegno-divorzile-sezioni-unite-18287-2018.md`. Il nome del file diventa l'URL dell'articolo.

## 2. Frontmatter

```yaml
---
titolo: "Titolo leggibile dell'articolo"
titoloSeo: "Titolo breve per Google"          # obbligatorio se il titolo supera i 60 caratteri
descrizione: "Sintesi di 1–2 frasi mostrata in pagina (max 260 caratteri)."
descrizioneSeo: "Meta description di 140–155 caratteri."
data: 2026-12-15
aggiornato: 2027-01-10                       # facoltativo
immagine: "../../assets/aree/<slug-area>.webp"
immagineAlt: "Testo alternativo pertinente (40–150 caratteri)"
sentenza: "Cass. civ., Sez. III, 10 dicembre 2026, n. 12345"
categoria: "Responsabilità Civile e Risarcimento Danni"
tag: ["parola chiave", "altra parola chiave"]
bozza: false
---
```

| Campo | Regola |
|---|---|
| `titolo` | Chiaro e informativo, senza toni sensazionalistici. |
| `titoloSeo` | Max **60 caratteri** incluso il suffisso che il sito aggiunge in automatico (` \| Avv. La Gatta`): restare entro **44 caratteri** per averlo sempre. |
| `descrizioneSeo` | Tra **140 e 155 caratteri**. Inizia con il tema, cita la pronuncia, chiude con il beneficio per il lettore. |
| `data` | Data di pubblicazione (AAAA-MM-GG). |
| `aggiornato` | Solo se il contenuto è stato rivisto in modo sostanziale. |
| `sentenza` | Estremi completi e verificati della pronuncia commentata. |
| `categoria` | Esattamente una delle sette aree (vedi tabella al punto 3). |
| `tag` | 2–5 parole chiave in minuscolo. |

## 3. Immagine di copertina (assegnazione automatica)

Ogni area ha un’immagine dedicata in `src/assets/aree/`. **Assegna sempre l’immagine corrispondente alla
`categoria` scelta**, copiando il percorso dalla tabella:

| `categoria` | `immagine` | Soggetto raffigurato |
|---|---|---|
| Responsabilità Civile e Risarcimento Danni | `../../assets/aree/responsabilita-civile-e-risarcimento-danni.webp` | uno scudo |
| Contrattualistica e Consulenza Aziendale | `../../assets/aree/contrattualistica-e-consulenza-aziendale.webp` | un documento contrattuale |
| Obbligazioni e Diritti Reali | `../../assets/aree/obbligazioni-e-diritti-reali.webp` | una chiave |
| Aste Immobiliari | `../../assets/aree/aste-immobiliari.webp` | un martelletto d’asta |
| Tutela del Patrimonio | `../../assets/aree/tutela-del-patrimonio.webp` | uno scudo con segno di spunta |
| Recupero Crediti | `../../assets/aree/recupero-crediti.webp` | una moneta |
| Diritto di Famiglia e Successioni | `../../assets/aree/diritto-di-famiglia-e-successioni.webp` | le sagome di una famiglia |
| *(qualsiasi altro caso)* | `../../assets/aree/giurisprudenza.webp` | una bilancia della giustizia |

Se il campo `immagine` viene omesso, il sito usa comunque l’immagine dell’area; indicarlo esplicitamente rende
l’articolo autosufficiente.

### Come scrivere `immagineAlt`

- **Lunghezza:** 40–150 caratteri (minimo tecnico 20).
- **Struttura:** *soggetto raffigurato* + *“in oro su fondo blu notte”* + *area* + *tema dell’articolo*.
- Descrive ciò che si vede e lo collega al tema; non ripete il titolo parola per parola.
- Niente “immagine di…” o “foto di…”, niente elenchi di parole chiave, niente nomi di clienti o dati personali.
- Esempi:
  - `Le sagome di una famiglia in oro su fondo blu notte, simbolo del diritto di famiglia, per l'articolo sull'assegno divorzile`
  - `Un martelletto d’asta in oro su fondo blu notte, simbolo delle aste immobiliari, per l'articolo sull'offerta per persona da nominare`

### Immagini diverse da quelle d’area

Usare solo immagini sobrie, coerenti con la palette (blu notte, oro tenue, grigio ardesia), di cui lo studio
detiene i diritti. Salvarle in `src/assets/blog/` in formato **WebP**, orientamento orizzontale **1200×630 px**
(rapporto 40:21), peso indicativo sotto i 150 KB. Astro le ottimizza e ridimensiona in automatico.
Le immagini d’area si rigenerano con `node scripts/genera-immagini-aree.mjs`.

## 4. Struttura del testo

1. `## Il contesto` — il problema giuridico e il contrasto, se presente.
2. `## Il principio affermato` — la regola di diritto, eventualmente con una citazione breve (`>`).
3. `## Le conseguenze pratiche` — cosa cambia per cittadini e imprese, con elenchi puntati.
4. `## In sintesi` — 2–3 frasi conclusive.

Lunghezza indicativa: 600–1.000 parole. Usare titoli `##` e `###` (mai `#`, riservato al titolo della pagina).

## 5. Tono e regole deontologiche

- Linguaggio chiaro, divulgativo e preciso; spiegare i termini tecnici.
- Rispettare gli artt. 17 e 35 del Codice Deontologico Forense: nessun tono promozionale, comparativo o
  autocelebrativo, nessuna promessa di risultato, nessun riferimento a clienti o casi identificabili.
- Non usare il termine “specialista” o “specializzato” riferito all’avvocato.
- Verificare sempre estremi e contenuto delle pronunce citate. In caso di dubbio non pubblicare (`bozza: true`).
- Il sito aggiunge in automatico il box autore, il disclaimer informativo e il box di richiesta consulenza:
  non ripeterli nel testo.
