# Linee guida editoriali — Blog / Giurisprudenza

Regole **tassative** per ogni articolo pubblicato in `src/content/blog/`, sia scritto a mano sia generato
automaticamente. Se una regola non può essere rispettata, l’articolo non si pubblica (`bozza: true`).

---

## 0. Procedura in sintesi

1. **Stato delle aree** → `node automation/stato-aree.mjs`: individua l’area più indietro.
2. **Candidati del giorno** → `node automation/fonti.mjs`: elenca le novità degli ultimi 60 giorni non ancora trattate
   (le fonti sono in `automation/sources.json`; `--verifica` controlla che rispondano).
3. **Selezione** secondo il punto 1 (ribilanciamento).
4. **Controllo duplicati** in `automation/processed.json` (URL, titolo della fonte, estremi della pronuncia).
5. **Verifica sulla fonte primaria** e raccolta dei dettagli (punto 2).
6. **Scrittura** dell’articolo nel rispetto dei punti 3–6.
7. **Registrazione** del caso in `automation/processed.json`.
8. **Build** (`npm run build`): deve terminare senza errori; lo schema blocca titoli e descrizioni fuori misura.

---

## 1. Selezione e ribilanciamento tra le 7 aree

- Si scrive **esclusivamente** nelle 7 aree dello studio, con il nome esatto usato nello schema:
  1. Responsabilità Civile e Risarcimento Danni
  2. Contrattualistica e Consulenza Aziendale
  3. Obbligazioni e Diritti Reali
  4. Aste Immobiliari
  5. Tutela del Patrimonio
  6. Recupero Crediti
  7. Diritto di Famiglia e Successioni
- **Vietato** creare categorie generiche (“Altro”, “Varie”, “News”) o pubblicare argomenti fuori tema
  (penale, tributario, lavoro, amministrativo puro, notizie di politica giudiziaria).
- **Nessun calendario fisso** per giorno della settimana. Prima di scegliere, esegui `node automation/stato-aree.mjs`,
  che conta gli articoli presenti in `src/content/blog/` per ciascuna area e indica la data dell’ultimo articolo.
- **Priorità:** le novità recenti che appartengono alle aree con **meno articoli** e, a parità, a quelle
  **non aggiornate da più tempo**. Una novità di un’area già ben coperta si sceglie solo se nelle aree più indietro
  non c’è nulla di rilevante.
- **Se per l’area più indietro non ci sono sentenze fresche** tra i candidati del giorno:
  1. cerca una pronuncia rilevante degli **ultimi 30–60 giorni** non ancora trattata (anche su fonte primaria);
  2. in mancanza, scrivi una **guida pratica approfondita** su un istituto chiave della stessa area, basata su
     normativa vigente e orientamenti consolidati della Cassazione. **Mai sentenze inventate**: in una guida si
     citano solo pronunce di cui si sono verificati estremi e contenuto, altrimenti si citano solo le norme.
     Per le guide il campo `sentenza` indica la norma o l’istituto (es. `"Art. 2901 c.c. — azione revocatoria"`).

## 2. Originalità assoluta e verifica

- Le fonti esterne servono **solo** a individuare la notizia (di legittimità o di merito), l’argomento e gli
  estremi della pronuncia.
- **Prima di scrivere**, raccogli quanti più dettagli possibile sulla pronuncia: testo integrale o scheda ufficiale
  su fonti primarie (`fontiPrimariePerVerifica` in `sources.json`: scheda della Corte di Cassazione, SentenzeWeb,
  Normattiva per le norme).
- **Mai** inventare o “ricostruire” numeri, sezioni, date, nomi delle parti o massime. Se un dato non è verificato,
  non si scrive; se gli estremi non sono verificabili, la notizia si scarta.
- **Vietato copiare o parafrasare** articoli giornalistici o di altri siti: niente frasi, struttura o esempi presi
  dalla fonte. Il testo va rielaborato in modo **interamente autonomo**: caso concreto, principio di diritto e
  conseguenze pratiche spiegati con parole e ragionamenti propri.
- Nessuna citazione testuale dalle fonti giornalistiche. Dalla pronuncia si può citare al massimo un passaggio
  breve, tra virgolette, per il principio di diritto.

## 3. Titolo, SEO e copertina

Rispettare **tassativamente** i campi definiti in `src/content.config.ts`:

```yaml
---
titolo: "Risarcimento terzo trasportato: cosa dice la Cassazione"
titoloSeo: "Risarcimento terzo trasportato: cosa dice la Cassazione"
descrizione: "Sintesi mostrata in pagina, tra 140 e 155 caratteri."
descrizioneSeo: "Meta description per Google, tra 140 e 155 caratteri."
data: 2026-12-15
immagine: "../../assets/aree/responsabilita-civile-e-risarcimento-danni.webp"
immagineAlt: "Uno scudo in oro su fondo blu notte, simbolo della responsabilità civile, per l'articolo sul terzo trasportato"
sentenza: "Cass. civ., Sez. III, ord. 10 dicembre 2026, n. 12345"
categoria: "Responsabilità Civile e Risarcimento Danni"
tag: ["terzo trasportato", "sinistro stradale", "risarcimento danni"]
bozza: false
---
```

| Campo | Regola |
|---|---|
| `titolo` | **Breve** (indicativamente 45–65 caratteri), costruito sulle **parole chiave reali** che le persone cercano, seguite dal riferimento alla Cassazione o al tema pratico. Niente sensazionalismo. Es.: “Risarcimento terzo trasportato: cosa dice la Cassazione”. |
| `titoloSeo` | **Max 60 caratteri** tutto compreso. Il sito aggiunge ` \| Avv. La Gatta` solo se c’è spazio: stare entro 44 caratteri per averlo. |
| `descrizione` | **140–155 caratteri**: sintesi chiara del principio, mostrata in pagina e nelle schede. |
| `descrizioneSeo` | **140–155 caratteri**: tema + pronuncia + utilità pratica per il lettore. |
| `data` | Data di pubblicazione (AAAA-MM-GG). `aggiornato` solo per revisioni sostanziali. |
| `sentenza` | Estremi completi e **verificati** (autorità, sezione, tipo di provvedimento, data, numero). |
| `categoria` | Una delle 7 aree, scritta esattamente come al punto 1. |
| `tag` | 2–5 parole chiave in minuscolo, coerenti con il titolo. |
| `immagine` / `immagineAlt` | Copertina della categoria scelta (tabella sotto) e alt pertinente. |

### Copertina della categoria

Assegna **sempre** l’immagine corrispondente alla `categoria`:

| `categoria` | `immagine` | Soggetto raffigurato |
|---|---|---|
| Responsabilità Civile e Risarcimento Danni | `../../assets/aree/responsabilita-civile-e-risarcimento-danni.webp` | uno scudo |
| Contrattualistica e Consulenza Aziendale | `../../assets/aree/contrattualistica-e-consulenza-aziendale.webp` | un documento contrattuale |
| Obbligazioni e Diritti Reali | `../../assets/aree/obbligazioni-e-diritti-reali.webp` | una chiave |
| Aste Immobiliari | `../../assets/aree/aste-immobiliari.webp` | un martelletto d’asta |
| Tutela del Patrimonio | `../../assets/aree/tutela-del-patrimonio.webp` | uno scudo con segno di spunta |
| Recupero Crediti | `../../assets/aree/recupero-crediti.webp` | una moneta |
| Diritto di Famiglia e Successioni | `../../assets/aree/diritto-di-famiglia-e-successioni.webp` | le sagome di una famiglia |

**`immagineAlt`** (40–150 caratteri): *soggetto raffigurato* + “in oro su fondo blu notte” + *area* + *tema
dell’articolo*. Niente “immagine di…”, niente elenchi di parole chiave, niente dati personali.
Es.: `Un martelletto d’asta in oro su fondo blu notte, simbolo delle aste immobiliari, per l'articolo sul saldo prezzo`.

Altre immagini solo se sobrie, coerenti con la palette e con diritti verificati: WebP, 1200×630 px, in
`src/assets/blog/`. Le immagini d’area si rigenerano con `node scripts/genera-immagini-aree.mjs`.

## 4. Slug URL

- Il nome del file `.md` è lo slug: derivato dalle **parole chiave principali**, minuscolo, parole separate da
  trattini, senza accenti, articoli o preposizioni superflue, senza date.
- Es.: `risarcimento-terzo-trasportato-sinistro-stradale.md` → `/blog/risarcimento-terzo-trasportato-sinistro-stradale/`.
- Prima di salvare, verificare che lo slug non esista già in `src/content/blog/`.

## 5. Qualità YMYL — struttura obbligatoria

Lunghezza **minima 750–1.000 parole** di testo (escluso il frontmatter). Struttura:

1. **Introduzione diretta** (senza titolo, 2–4 frasi): risponde subito al dubbio pratico del lettore.
2. `## Il caso concreto` — i fatti spiegati con linguaggio chiaro e accessibile, senza dati identificativi delle parti.
3. `## Il principio affermato dalla Cassazione` (o “dal Tribunale”, “dalla Corte d’appello”) — la regola di diritto,
   con gli **estremi completi** della sentenza o ordinanza e le norme applicate.
4. `## Cosa cambia in pratica` — conseguenze concrete per cittadini, danneggiati, imprese o professionisti, con
   elenchi puntati, termini e cautele da osservare.
5. `## Domande frequenti` — **3–4 FAQ** formulate come le domande reali degli utenti, ciascuna come `### Domanda?`
   seguita da una risposta di 2–4 frasi.
6. **1–2 link interni** ad altri articoli già presenti **nello stesso settore**, inseriti nel testo in modo naturale:
   `[testo del link](/blog/slug-articolo/)`. Se nel settore non ci sono ancora articoli, collegare la pagina
   dell’area: `[responsabilità civile](/aree-di-attivita/responsabilita-civile-e-risarcimento-danni/)`.

Formattazione: solo titoli `##` e `###` (mai `#`); grassetto con moderazione per i concetti chiave.
Il sito aggiunge in automatico autore, disclaimer informativo e box di richiesta consulenza: **non ripeterli**.

## 6. Smistamento e salvataggio

- Assegna una sola delle 7 categorie, scritta esattamente come nello schema (punto 1).
- Salva il file in `src/content/blog/<slug>.md`. L’articolo comparirà da solo nel blog, nella pagina dell’area,
  in home (ultimi 3) e nella sitemap.
- Aggiungi il caso a `automation/processed.json`:

```json
{
  "estremi": "Cass. civ., Sez. III, ord. 10 dicembre 2026, n. 12345",
  "titolo": "Risarcimento terzo trasportato: cosa dice la Cassazione",
  "slug": "risarcimento-terzo-trasportato-sinistro-stradale",
  "categoria": "Responsabilità Civile e Risarcimento Danni",
  "url": "https://… (URL della notizia di partenza)",
  "titoloFonte": "Titolo della notizia di partenza",
  "fonte": "id della fonte in sources.json",
  "dataElaborazione": "2026-12-15"
}
```

Aggiorna anche il campo `aggiornato` del registro. Le notizie **scartate** perché fuori tema o non verificabili
si possono registrare con `"slug": null` e `"categoria": null`, così non vengono riproposte.

## 7. Tono e regole deontologiche

- Linguaggio chiaro, divulgativo e preciso; spiegare i termini tecnici alla prima occorrenza.
- Rispettare gli artt. 17 e 35 del Codice Deontologico Forense: nessun tono promozionale, comparativo o
  autocelebrativo, nessuna promessa di risultato, nessun riferimento a clienti o casi identificabili.
- Non usare “specialista” o “specializzato” riferiti all’avvocato.
- In caso di dubbio su estremi, contenuto o attualità di una pronuncia: **non pubblicare**.
