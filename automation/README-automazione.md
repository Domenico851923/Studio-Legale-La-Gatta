# Automazione giornaliera degli articoli

Ogni giorno, al primo accesso al Mac, `automation/run-daily.sh`:

1. controlla `automation/last-run.txt` ed esce subito se ha già girato oggi (salvo `--force`);
2. verifica che il progetto non abbia modifiche in sospeso e scarica gli aggiornamenti da GitHub (`git pull`);
3. raccoglie i candidati dalle fonti (`node automation/fetch-candidates.mjs` → `automation/candidates.json`, con lo
   stato delle 7 aree);
4. chiede a Claude, con `claude -p` e le istruzioni di `automation/prompt.md` + `editorial-guidelines.md`, di
   scegliere un argomento, verificarlo, scrivere l'articolo, aggiornare `processed.json` ed eseguire la build;
5. controlla il risultato: un solo articolo nuovo, nessun altro file toccato, registro aggiornato, almeno 700 parole;
6. ripete `npm run build`;
7. aggiorna `last-run.txt`, fa commit e push sul branch attivo → Vercel pubblica il sito.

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

## Avvio automatico all'accesso (launchd)

Il file `automation/launchd/com.studiolegale.lagatta.sentenze.plist` **non è attivo**. Attivalo solo dopo un test
riuscito:

```bash
cp ~/Sites/Sito/automation/launchd/com.studiolegale.lagatta.sentenze.plist ~/Library/LaunchAgents/
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.studiolegale.lagatta.sentenze.plist
```

Da quel momento lo script parte a ogni accesso al Mac (e subito, al momento dell'attivazione).
Lo script aspetta fino a 5 minuti che la rete sia disponibile.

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

## Condivisione su Facebook e LinkedIn (Make)

La condivisione sui social **non** è fatta da `run-daily.sh`: la gestiscono due scenari di Make che leggono il feed RSS
del sito. Ogni articolo pubblicato dallo script entra nel feed dopo il deploy di Vercel (1–2 minuti) e Make lo
condivide al controllo successivo.

| | Valore |
|---|---|
| Feed RSS | `https://www.avvocatolagatta.it/rss.xml` (scritto così, senza parentesi né altri caratteri) |
| Scenario Facebook | Make `9167173` → Pagina **Avvocato Domenico La Gatta** (`https://www.facebook.com/profile.php?id=100054495578852`, categoria “Avvocato e studio legale”) |
| Scenario LinkedIn | Make `9167633` → profilo `https://www.linkedin.com/in/domenico-la-gatta-57238631/` |

**Facebook:** l'account è una **Pagina** (le nuove Pagine Facebook usano indirizzi `profile.php?id=…`), quindi la
pubblicazione automatica è consentita. In Make va collegata con il modulo *Facebook Pages → Create a Post*, scegliendo
la Pagina, non il profilo personale.

**Configurazione consigliata degli scenari**

1. Modulo *RSS → Watch RSS feed items*, URL `https://www.avvocatolagatta.it/rss.xml`, *Maximum number of returned items* = 1.
2. Al primo avvio, in *Choose where to start*, selezionare **From now on**: altrimenti Make ricondivide anche gli
   articoli già pubblicati (quello del 14/12/2026 è già sulla Pagina Facebook).
3. Testo del post: i campi *Title*, *Description* e *URL* del modulo RSS (titolo, una riga vuota, sintesi e link). L'anteprima (titolo, immagine,
   descrizione) la generano Facebook e LinkedIn dai meta Open Graph della pagina.
4. Pianificazione: ogni 1–3 ore è sufficiente (un articolo al giorno).

**Caratteristiche del feed** (`src/pages/rss.xml.ts`, generato a ogni build): RSS 2.0, UTF-8 senza BOM, risposta
`200` con `Content-Type: application/rss+xml; charset=utf-8` (impostato in `vercel.json`), nessun blocco per user
agent o indirizzi cloud, date RFC 822, articoli dal più recente. Controllo rapido:

```bash
curl -i https://www.avvocatolagatta.it/rss.xml
```

**Se Make segnala “Couldn't read the RSS feed … UnexpectedError”**

- ricopiare l'URL a mano nel modulo RSS: un URL incollato con parentesi quadre o tonde (es. `[https://…](https://…)`)
  non è un indirizzo valido;
- usare *Run once* sul solo modulo RSS per vedere se il problema è nel feed o nei moduli successivi;
- verificare il feed con il validatore W3C:
  <https://validator.w3.org/feed/check.cgi?url=https://www.avvocatolagatta.it/rss.xml>;
- in alternativa al modulo RSS: *HTTP → Make a request* (GET sull'URL del feed) seguito da *XML → Parse XML*.

I testi dei post devono restare informativi e privi di toni promozionali o comparativi (artt. 17 e 35 CDF).
