#!/bin/bash
# =============================================================================
#  Automazione giornaliera: nuovo articolo giuridico con `claude -p`
#
#  Uso:
#    automation/run-daily.sh              esecuzione normale (una volta al giorno)
#    automation/run-daily.sh --force      esegue anche se ha già girato oggi
#    automation/run-daily.sh --no-push    test: scrive l'articolo e fa la build, ma NON fa commit né push
#
#  Variabili facoltative:
#    CLAUDE_BIN=/percorso/claude          se `claude` non è nel PATH
#    CLAUDE_MODEL=<modello>               modello da usare (predefinito: quello della CLI)
#
#  Log dell'ultima esecuzione: automation/last-run.log
#  Storico sintetico:          automation/run-history.log
# =============================================================================
set -uo pipefail

cd "$(dirname "$0")/.." || exit 1
RADICE="$(pwd)"
AUTO="$RADICE/automation"
LOG="$AUTO/last-run.log"
STORICO="$AUTO/run-history.log"
ULTIMA="$AUTO/last-run.txt"
OGGI="$(date +%F)"

FORCE=0
PUSH=1
for arg in "$@"; do
  case "$arg" in
    --force) FORCE=1 ;;
    --no-push) PUSH=0 ;;
    -h|--help) sed -n '2,17p' "$0"; exit 0 ;;
    *) echo "Opzione sconosciuta: $arg (usa --help)"; exit 2 ;;
  esac
done

# PATH completo anche quando lo script è avviato da launchd (ambiente minimo)
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$HOME/.claude/local:$HOME/.npm-global/bin:/usr/bin:/bin:/usr/sbin:/sbin:${PATH:-}"

log()    { echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*"; }
avviso() { /usr/bin/osascript -e "display notification \"$1\" with title \"Studio La Gatta — articolo automatico\"" >/dev/null 2>&1 || true; }
storico(){ echo "$(date '+%Y-%m-%d %H:%M') | $*" >> "$STORICO"; }
fine_errore() {
  log "ERRORE: $*"
  log "Nessun commit eseguito. Controlla i file modificati con: git status"
  storico "ERRORE | $*"
  avviso "Errore: $*"
  exit 1
}

# --- Controllo "già eseguito oggi" (prima di toccare il log, per non sovrascriverlo) ---
if [[ $FORCE -eq 0 && -f "$ULTIMA" && "$(tr -d '[:space:]' < "$ULTIMA")" == "$OGGI" ]]; then
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] Già eseguito oggi ($OGGI): nessuna azione. Usa --force per ripetere." >> "$LOG"
  exit 0
fi

# --- Tiene sveglio il Mac per tutta la durata dell'esecuzione ---
# Senza questo, lo stop per inattività (soprattutto a batteria) può interrompere la redazione a metà.
# caffeinate -i impedisce solo lo stop per inattività e termina insieme allo script.
if [[ -z "${AUTOMAZIONE_SVEGLIA:-}" && -x /usr/bin/caffeinate ]]; then
  export AUTOMAZIONE_SVEGLIA=1
  exec /usr/bin/caffeinate -i "$AUTO/$(basename "$0")" "$@"
fi

# --- Evita esecuzioni sovrapposte e rileva quelle interrotte ---
LOCK="$AUTO/.run.lock"
INTERROTTA=""
if ! mkdir "$LOCK" 2>/dev/null; then
  PID_PRECEDENTE="$(cat "$LOCK/pid" 2>/dev/null || true)"
  if [[ -n "$PID_PRECEDENTE" ]] && kill -0 "$PID_PRECEDENTE" 2>/dev/null; then
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] Un'altra esecuzione è in corso (PID $PID_PRECEDENTE): esco." >> "$LOG"
    exit 0
  fi
  # Blocco rimasto da un'esecuzione che non è arrivata alla fine (Mac spento o processo terminato)
  INTERROTTA="$(cat "$LOCK/avvio" 2>/dev/null || echo 'data sconosciuta')"
  rm -rf "$LOCK"
  mkdir "$LOCK" || exit 1
fi
echo $$ > "$LOCK/pid"
date '+%Y-%m-%d %H:%M' > "$LOCK/avvio"
trap 'rm -rf "$LOCK"' EXIT
trap 'echo "$(date "+%Y-%m-%d %H:%M") | INTERROTTA | esecuzione terminata da un segnale prima della fine" >> "$STORICO"; exit 1' TERM INT HUP

# --- Da qui tutto l'output va anche nel log (sovrascritto a ogni esecuzione) ---
exec > >(tee "$LOG") 2>&1

log "=== Avvio automazione articolo giuridico ==="
if [[ -n "$INTERROTTA" ]]; then
  log "ATTENZIONE: l'esecuzione avviata il $INTERROTTA non è arrivata alla fine (Mac spento o processo terminato)."
  storico "INTERROTTA | esecuzione avviata il $INTERROTTA non completata"
fi
log "Cartella: $RADICE | modalità: $([[ $PUSH -eq 1 ]] && echo 'pubblicazione' || echo 'TEST senza push')$([[ $FORCE -eq 1 ]] && echo ' | --force')"

# --- Prerequisiti ---
CLAUDE_BIN="${CLAUDE_BIN:-$(command -v claude || true)}"
[[ -n "$CLAUDE_BIN" && -x "$CLAUDE_BIN" ]] || fine_errore "CLI 'claude' non trovata. Installa Claude Code (vedi automation/README-automazione.md) oppure imposta CLAUDE_BIN."
command -v node >/dev/null || fine_errore "Node.js non trovato nel PATH."
command -v npm  >/dev/null || fine_errore "npm non trovato nel PATH."
log "claude: $CLAUDE_BIN ($("$CLAUDE_BIN" --version 2>/dev/null | head -1))"

# --- Stato git: deve essere pulito, così il commit conterrà solo il lavoro di oggi ---
RAMO="$(git branch --show-current)"
[[ -n "$RAMO" ]] || fine_errore "Repository non su un branch (detached HEAD)."
if [[ -n "$(git status --porcelain)" ]]; then
  git status --short
  if [[ "$(git status --porcelain | grep -v -e '^ M automation/processed.json$' -e '^?? src/content/blog/[^/]*\.md$')" == "" ]] \
     && git status --porcelain | grep -q '^?? src/content/blog/'; then
    log "Sembra un articolo lasciato da un'esecuzione interrotta: rileggilo, poi pubblicalo con"
    log "  npm run build && git add . && git commit -m \"Nuovo articolo giuridico automatico\" && git push"
    log "oppure scartalo con: git restore automation/processed.json && rm src/content/blog/<slug>.md"
    fine_errore "Articolo di un'esecuzione interrotta in attesa di revisione: nessun nuovo articolo oggi."
  fi
  fine_errore "Ci sono modifiche non salvate nel progetto: salvale o annullale prima dell'automazione."
fi
if [[ $PUSH -eq 1 ]]; then
  log "Aggiorno il branch '$RAMO' da GitHub…"
  git pull --ff-only || fine_errore "git pull non riuscito (branch divergente o rete assente)."
fi

# --- 1. Raccolta candidati (con attesa della rete all'accensione del Mac) ---
log "1/5 Raccolta candidati dalle fonti…"
ok=0
for tentativo in 1 2 3 4 5; do
  if node automation/fetch-candidates.mjs; then ok=1; break; fi
  log "Fonti non raggiungibili (tentativo $tentativo/5): riprovo tra 60 secondi…"
  sleep 60
done
[[ $ok -eq 1 ]] || fine_errore "Raccolta candidati non riuscita."

ARTICOLI_PRIMA="$(ls src/content/blog/*.md 2>/dev/null | sort)"

# --- 2. Redazione con claude -p ---
log "2/5 Redazione dell'articolo con claude -p (può richiedere alcuni minuti)…"
PROMPT_FILE="$(mktemp -t articolo-prompt)"
{
  cat "$AUTO/prompt.md"
  echo
  echo "## Contesto di oggi"
  echo
  echo "- Data di oggi: $OGGI (usala nel campo \`data\` e in \`dataElaborazione\`)."
  echo "- Stato delle 7 aree (dalla più indietro):"
  node -e '
    const d = require("./automation/candidates.json");
    for (const a of d.statoAree.aree) console.log(`  - ${a.area}: ${a.articoli} articoli, ultimo ${a.ultimo ?? "mai"}`);
    console.log(`- Candidati disponibili in automation/candidates.json: ${d.candidati.length}`);
  '
} > "$PROMPT_FILE"

MODELLO_ARGS=()
[[ -n "${CLAUDE_MODEL:-}" ]] && MODELLO_ARGS=(--model "$CLAUDE_MODEL")

STRUMENTI="Read,Write,Edit,Glob,Grep,WebFetch,WebSearch,Bash(npm run build),Bash(node automation/stato-aree.mjs),Bash(node automation/fonti.mjs:*),Bash(ls:*),Bash(wc:*),Bash(cat:*),Bash(head:*),Bash(curl:*)"

RISPOSTA_FILE="$(mktemp -t articolo-risposta)"
"$CLAUDE_BIN" -p \
  --permission-mode acceptEdits \
  --allowedTools "$STRUMENTI" \
  --disallowedTools "Bash(git:*)" \
  --max-turns 80 \
  --output-format text \
  ${MODELLO_ARGS[@]+"${MODELLO_ARGS[@]}"} \
  < "$PROMPT_FILE" | tee "$RISPOSTA_FILE"
ESITO_CLAUDE=${PIPESTATUS[0]}
rm -f "$PROMPT_FILE"
[[ $ESITO_CLAUDE -eq 0 ]] || fine_errore "claude -p terminato con codice $ESITO_CLAUDE."

RIGA_ESITO="$(grep -E '^\s*`?ESITO:' "$RISPOSTA_FILE" | tail -1 | sed 's/`//g')"
rm -f "$RISPOSTA_FILE"
log "Esito dichiarato da Claude: ${RIGA_ESITO:-nessuno}"

# --- 3. Controlli sui file prodotti ---
log "3/5 Controllo dei file modificati…"
ARTICOLI_DOPO="$(ls src/content/blog/*.md 2>/dev/null | sort)"
NUOVI="$(comm -13 <(echo "$ARTICOLI_PRIMA") <(echo "$ARTICOLI_DOPO"))"
N_NUOVI="$(echo -n "$NUOVI" | grep -c . || true)"

if [[ "$N_NUOVI" -eq 0 ]]; then
  MODIFICHE="$(git status --porcelain)"
  if [[ -z "$MODIFICHE" ]]; then
    fine_errore "Nessun nuovo articolo creato. ${RIGA_ESITO:-}"
  fi
  if [[ "$MODIFICHE" == " M automation/processed.json" ]] && node -e 'JSON.parse(require("fs").readFileSync("automation/processed.json","utf8"))'; then
    # Nessun articolo, ma Claude ha registrato i candidati scartati: si salva il registro
    # così domani non verranno riproposti (last-run.txt non si aggiorna: si può riprovare).
    if [[ $PUSH -eq 1 ]]; then
      git add automation/processed.json && git commit -q -m "Registro: candidati scartati" -m "$RIGA_ESITO" && git push -q origin "$RAMO" \
        && log "Registro dei candidati scartati salvato e pubblicato."
    else
      log "Modalità TEST: il registro processed.json è stato aggiornato ma non salvato su git."
    fi
    storico "NESSUN ARTICOLO | ${RIGA_ESITO:-}"
    avviso "Nessun articolo oggi: vedi automation/last-run.log"
    exit 0
  fi
  git status --short
  fine_errore "Nessun nuovo articolo creato e file modificati in modo inatteso. ${RIGA_ESITO:-}"
fi
[[ "$N_NUOVI" -eq 1 ]] || fine_errore "Creati $N_NUOVI articoli invece di uno: $NUOVI"

# Solo il nuovo articolo e il registro possono essere cambiati
INATTESI="$(git status --porcelain | awk '{print $2}' | grep -v -x -e "$NUOVI" -e "automation/processed.json" || true)"
[[ -z "$INATTESI" ]] || fine_errore "Modificati file non previsti: $(echo $INATTESI)"

node -e 'JSON.parse(require("fs").readFileSync("automation/processed.json","utf8"))' \
  || fine_errore "automation/processed.json non è un JSON valido."
SLUG="$(basename "$NUOVI" .md)"
grep -q "\"$SLUG\"" automation/processed.json || fine_errore "Il registro processed.json non contiene lo slug '$SLUG'."
PAROLE="$(awk '/^---$/ && n<2 {n++; next} n>=2' "$NUOVI" | wc -w | tr -d ' ')"
log "Nuovo articolo: $NUOVI (circa $PAROLE parole)"
[[ "$PAROLE" -ge 700 ]] || fine_errore "Articolo troppo breve ($PAROLE parole, minimo 750)."

# --- 4. Build di verifica ---
log "4/5 Build di verifica (npm run build)…"
npm run build || fine_errore "La build non è riuscita: l'articolo non viene pubblicato."
log "Build riuscita."

# --- 5. Pubblicazione ---
if [[ $PUSH -eq 0 ]]; then
  log "5/5 Modalità TEST: nessun commit e nessun push."
  log "Rivedi l'articolo: $NUOVI"
  log "Per pubblicarlo:  git add . && git commit -m \"Nuovo articolo giuridico automatico\" && git push"
  log "Per scartarlo:    git restore automation/processed.json && rm \"$NUOVI\""
  storico "TEST OK | $NUOVI"
  avviso "Test completato: articolo da rivedere ($SLUG)"
  exit 0
fi

log "5/5 Commit e push sul branch '$RAMO'…"
echo "$OGGI" > "$ULTIMA"
git add . || fine_errore "git add non riuscito."
git commit -m "Nuovo articolo giuridico automatico" -m "$RIGA_ESITO" || fine_errore "git commit non riuscito."
git push origin "$RAMO" || fine_errore "git push non riuscito: il commit è salvato in locale, riprova con 'git push'."

log "Pubblicato: $NUOVI → Vercel aggiornerà il sito in pochi minuti."
storico "PUBBLICATO | $NUOVI | $RIGA_ESITO"
avviso "Nuovo articolo pubblicato: $SLUG"

# --- Condivisione social: avvisa Make (webhook) quando la pagina è online ---
log "Condivisione social: attendo che l'articolo sia online e avviso Make…"
if node automation/notifica-social.mjs "$SLUG" --attendi; then
  log "Condivisione social completata (o nessun webhook configurato)."
else
  log "ATTENZIONE: condivisione social non riuscita. Per riprovare: node automation/notifica-social.mjs $SLUG --attendi"
  storico "SOCIAL NON INVIATO | $SLUG"
  avviso "Articolo online, ma condivisione social non riuscita: vedi last-run.log"
fi
log "=== Fine ==="
