# Automazione giornaliera degli articoli

Ogni giorno, al primo accesso al Mac o entro un'ora dal primo risveglio dallo stop, `automation/run-daily.sh`:

1. controlla `automation/last-run.txt` ed esce subito se ha già girato oggi (salvo `--force`);
2. verifica che il progetto non abbia modifiche in sospeso e scarica gli aggiornamenti da GitHub (`git pull`);
3. raccoglie i candidati dalle fonti (`node automation/fetch-candidates.mjs` → `automation/candidates.json`, con lo
   stato delle 7 aree);
4. chiede a Claude, con `claude -p` e le istruzioni di `automation/prompt.md` + `editorial-guidelines.md`, di
   scegliere un argomento, verificarlo, scrivere l'articolo, aggiornare `processed.json` ed eseguire la build;
5. controlla il risultato: un solo articolo nuovo, nessun altro file toccato, registro aggiornato, almeno 700 parole;
6. ripete `npm run build`;
7. aggiorna `last-run.txt`, fa commit e push sul branch attivo → Vercel pubblica il sito.
8. attende che l'articolo sia online e avvisa Make (webhook) per la condivisione su Facebook e LinkedIn.

Durante l'esecuzione il Mac resta sveglio (`caffeinate -i`), così lo stop per inattività non interrompe la redazione.
Se un'esecuzione si interrompe comunque (Mac spento), la successiva lo segnala nel log e nello storico; se ha lasciato un
articolo non pubblicato, lo script si ferma e indica i comandi per pubblicarlo dopo averlo riletto o per scartarlo.

Se un passaggio fallisce, **non viene fatto alcun commit**: il motivo è in `automation/last-run.log` e compare una
notifica di macOS. Lo storico sintetico di tutte le esecuzioni è in `automation/run-history.log`.

## Requisiti (una sola volta)

1. **Claude Code CLI** installata e collegata al tuo account Claude (abbonamento, nessuna API key):

   ```bash
   curl -fsSL https://claude.ai/install.sh | bash
   ```

   Poi apri il Terminale, esegui `claude`, accedi con il tuo account e chiudi con `/exit`.
   Verifica con `claude --version`.

2. **Git** già configurato per il push su GitHub (lo è: il portachiavi di macOS conserva le credenziali).

## Test manuale (senza pubblicare)

```bash
cd ~/Sites/Sito && automation/run-daily.sh --force --no-push
```

- `--force` ignora il controllo “già eseguito oggi”;
- `--no-push` scrive l'articolo e fa la build, ma **non** fa commit né push.

Alla fine lo script indica il file creato. Per vederlo nel sito in locale: `npm run dev` e apri
`http://localhost:4321/blog/`. Poi:

- **pubblicarlo:** `git add . && git commit -m "Nuovo articolo giuridico automatico" && git push`
- **scartarlo:** `git restore automation/processed.json && rm src/content/blog/<slug>.md`

Esecuzione completa con pubblicazione, anche se ha già girato oggi: `automation/run-daily.sh --force`.

## Avvio automatico (launchd)

Il file `automation/launchd/com.studiolegale.lagatta.sentenze.plist` **non è attivo**. Attivalo solo dopo un test
riuscito:

```bash
cp ~/Sites/Sito/automation/launchd/com.studiolegale.lagatta.sentenze.plist ~/Library/LaunchAgents/
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.studiolegale.lagatta.sentenze.plist
```

Da quel momento lo script parte:

- a ogni accesso al Mac (e subito, al momento dell'attivazione: `RunAtLoad`);
- **ogni ora, al minuto 0** (`StartCalendarInterval`). Se a quell'ora il Mac è in stop, macOS esegue il controllo
  appena si risveglia: così l'articolo parte anche se il Mac non viene riavviato, entro un'ora dal primo utilizzo.

Se l'articolo del giorno è già stato pubblicato (`last-run.txt` = data di oggi) lo script esce subito senza fare
nulla e senza scrivere nel log: resta sempre un solo articolo al giorno. Lo script aspetta fino a 5 minuti che la rete
sia disponibile.

Dopo ogni modifica al file `.plist` va ricopiato e ricaricato:

```bash
cp ~/Sites/Sito/automation/launchd/com.studiolegale.lagatta.sentenze.plist ~/Library/LaunchAgents/
launchctl bootout gui/$(id -u)/com.studiolegale.lagatta.sentenze
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.studiolegale.lagatta.sentenze.plist
```

- **Avvio immediato di prova tramite launchd:** `launchctl kickstart -k gui/$(id -u)/com.studiolegale.lagatta.sentenze`
- **Stato:** `launchctl print gui/$(id -u)/com.studiolegale.lagatta.sentenze | head -20`
- **Disattivare:**

  ```bash
  launchctl bootout gui/$(id -u)/com.studiolegale.lagatta.sentenze
  rm ~/Library/LaunchAgents/com.studiolegale.lagatta.sentenze.plist
  ```

**Posizione del progetto.** Il progetto si trova in `~/Sites/Sito` e non sulla Scrivania: macOS protegge Scrivania,
Documenti e Download e impedirebbe a launchd di avviare lo script (“Operation not permitted”). Se sposti il progetto,
aggiorna i percorsi nel file `.plist` e ricaricalo.

## Opzioni

| Opzione / variabile | Effetto |
|---|---|
| `--force` | esegue anche se ha già girato oggi |
| `--no-push` | test: nessun commit e nessun push |
| `CLAUDE_BIN=/percorso/claude` | se `claude` non è nel PATH |
| `CLAUDE_MODEL=<nome>` | modello da usare (predefinito: quello impostato nella CLI) |

## Permessi concessi a Claude

`claude -p` gira in modalità non interattiva con permessi limitati: lettura e scrittura dei file del progetto,
ricerca e lettura di pagine web, anche con `curl` in sola lettura (per verificare le pronunce su SentenzeWeb e sulle altre fonti primarie), `npm run build` e gli script di `automation/`.
**Git è vietato a Claude**: commit e push li fa lo script solo dopo i controlli.

## Condivisione su Facebook e LinkedIn (Make, via webhook)

Dopo il push, `run-daily.sh` attende che l'articolo sia online su Vercel e **avvisa Make con un webhook**
(`automation/notifica-social.mjs`). Make riceve i dati dell'articolo e pubblica il post. Non serve più che Make legga il
feed RSS: il modulo RSS di Make restituiva un errore interno anche con il feed valido. Il feed `/rss.xml` resta attivo
per i lettori RSS.

| | Valore |
|---|---|
| Scenario Facebook | Make `9167173` → Pagina **Avvocato Domenico La Gatta** (`https://www.facebook.com/profile.php?id=100054495578852`, categoria “Avvocato e studio legale”) |
| Scenario LinkedIn | Make `9167633` → profilo `https://www.linkedin.com/in/domenico-la-gatta-57238631/` |
| Indirizzi dei webhook | `automation/social-webhooks.env` (escluso da git; modello in `social-webhooks.env.example`) |

**Facebook:** l'account è una **Pagina** (le nuove Pagine Facebook usano indirizzi `profile.php?id=…`), quindi la
pubblicazione automatica è consentita. In Make va usato il modulo *Facebook Pages → Create a Post* scegliendo la Pagina.

### Configurazione (una sola volta)

1. In ciascuno dei due scenari sostituisci il modulo RSS con **Webhooks → Custom webhook** → *Add* → dai un nome
   (es. “Articolo pubblicato – Facebook”) → *Save* → **Copy address to clipboard**.
2. Incolla i due indirizzi in `automation/social-webhooks.env`:

   ```
   MAKE_WEBHOOK_FACEBOOK=https://hook.eu1.make.com/…
   MAKE_WEBHOOK_LINKEDIN=https://hook.eu1.make.com/…
   ```

   Questi indirizzi sono privati: chi li conosce può far pubblicare post. Non vanno su GitHub (il file è già escluso).
3. Fai riconoscere a Make i campi: nel modulo webhook premi **Redetermine data structure**, poi dal Terminale:

   ```bash
   cd ~/Sites/Sito && node automation/notifica-social.mjs occupazione-abusiva-terreno-risarcimento-danno --prova
   ```

   L'invio di prova ha `prova = true`: subito dopo il webhook aggiungi un **filtro** “prova *Equal to* false”
   (operatore *Boolean*), così le prove non vengono mai pubblicate.
4. Nel modulo Facebook/LinkedIn usa i campi ricevuti, ad esempio:
   testo = `titolo` + riga vuota + `descrizione` + riga vuota + `hashtag`; link = `url`.
   L'anteprima (titolo, immagine, descrizione) la generano Facebook e LinkedIn dai meta Open Graph della pagina.
5. Salva e **attiva** gli scenari (*Scheduling: Immediately*, il valore predefinito per i webhook).

**Dati inviati a Make:** `titolo`, `descrizione` (descrizione SEO), `url`, `categoria`, `sentenza`, `data`, `tag`,
`hashtag`, `immagine` (URL dell'immagine di anteprima), `prova`.

### Comandi utili

```bash
node automation/notifica-social.mjs --test             # prova con dati fittizi "[TEST TECNICO – NON PUBBLICARE]"
node automation/notifica-social.mjs <slug> --mostra    # mostra i dati senza inviare nulla
node automation/notifica-social.mjs <slug> --prova     # invio di prova (filtrato dagli scenari)
node automation/notifica-social.mjs <slug> --attendi   # invio reale, dopo aver atteso che la pagina sia online
```

Se la condivisione non riesce (rete assente, scenario disattivato, errore di Make) l'articolo resta comunque
pubblicato: il log lo segnala, lo storico registra “SOCIAL NON INVIATO” e compare una notifica. Per riprovare basta
l'ultimo comando con lo slug dell'articolo.

I testi dei post devono restare informativi e privi di toni promozionali o comparativi (artt. 17 e 35 CDF).
