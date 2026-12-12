export interface Area {
  slug: string;
  titolo: string;
  titoloBreve: string;
  sottotitolo: string;
  icona: 'danni' | 'contratti' | 'chiave' | 'martello' | 'scudo' | 'moneta' | 'famiglia';
  intro: string;
  descrizione: string[];
  servizi: string[];
  faq: { domanda: string; risposta: string }[];
}

/** Aree di attività, nell'ordine in cui compaiono nel sito. */
export const aree: Area[] = [
  {
    slug: 'responsabilita-civile-e-risarcimento-danni',
    titolo: 'Responsabilità Civile e Risarcimento Danni',
    titoloBreve: 'Responsabilità e Danni',
    sottotitolo: 'Sinistri stradali e nautici, responsabilità professionale e sanitaria, danno alla persona',
    icona: 'danni',
    intro:
      'Chi subisce un danno ha diritto a un risarcimento integrale, documentato e giuridicamente fondato. Lo studio segue la pratica dalla raccolta delle prove fino alla definizione stragiudiziale o alla sentenza.',
    descrizione: [
      'La quantificazione del danno, patrimoniale e non patrimoniale, richiede un’analisi rigorosa delle tabelle di riferimento, della documentazione medica e degli orientamenti della Corte di Cassazione. Lo studio si avvale, ove necessario, di consulenti tecnici e medico-legali.',
      'L’assistenza riguarda sia il danneggiato sia il soggetto chiamato a rispondere, con particolare attenzione ai profili assicurativi e ai termini di prescrizione.',
    ],
    servizi: [
      'Risarcimento danni da sinistro stradale e nautico',
      'Responsabilità sanitaria e malpractice medica',
      'Responsabilità professionale',
      'Danno non patrimoniale e danno biologico',
      'Responsabilità da cose in custodia (art. 2051 c.c.)',
      'Rapporti con le compagnie assicurative',
      'Accertamento tecnico preventivo',
    ],
    faq: [
      {
        domanda: 'Entro quanto tempo devo chiedere il risarcimento?',
        risposta:
          'I termini di prescrizione variano: in linea generale cinque anni per l’illecito extracontrattuale e due anni per i danni da circolazione di veicoli, salvo ipotesi particolari. È opportuno rivolgersi a un legale il prima possibile.',
      },
      {
        domanda: 'Come viene quantificato il danno non patrimoniale?',
        risposta:
          'Si fa riferimento a criteri tabellari elaborati dalla giurisprudenza, personalizzati in base alle circostanze concrete del caso e alle conseguenze effettivamente subite dalla persona.',
      },
    ],
  },
  {
    slug: 'contrattualistica-e-consulenza-aziendale',
    titolo: 'Contrattualistica e Consulenza Aziendale',
    titoloBreve: 'Contratti e Impresa',
    sottotitolo: 'Redazione e negoziazione di contratti, assistenza continuativa a imprese e professionisti',
    icona: 'contratti',
    intro:
      'Un contratto ben scritto previene il contenzioso. Lo studio affianca imprese, professionisti e privati nella redazione, revisione e negoziazione degli accordi e nella gestione quotidiana dei rapporti commerciali.',
    descrizione: [
      'La consulenza contrattuale punta alla chiarezza delle clausole, a un’equilibrata ripartizione dei rischi e a strumenti di tutela efficaci in caso di inadempimento: penali, garanzie, clausole risolutive.',
      'Per le imprese lo studio offre anche un’assistenza continuativa, con pareri e verifiche su condizioni generali di contratto, rapporti con fornitori e clienti, contestazioni e trattative stragiudiziali.',
    ],
    servizi: [
      'Redazione e revisione di contratti',
      'Compravendita, appalto, fornitura, somministrazione',
      'Contratti di locazione abitativa e commerciale',
      'Condizioni generali di contratto',
      'Pareri e assistenza continuativa alle imprese',
      'Risoluzione per inadempimento e contestazioni',
      'Negoziazione e accordi transattivi',
    ],
    faq: [
      {
        domanda: 'Perché far rivedere un contratto prima di firmarlo?',
        risposta:
          'Una verifica preventiva consente di individuare clausole sbilanciate, obblighi poco chiari o tutele mancanti, quando è ancora possibile negoziarle. Correggere un contratto prima della firma costa molto meno che contestarlo dopo.',
      },
      {
        domanda: 'Cosa sono le clausole vessatorie?',
        risposta:
          'Nelle condizioni generali predisposte da una sola parte, alcune clausole particolarmente onerose (ad esempio limitazioni di responsabilità o deroghe alla competenza) sono efficaci solo se specificamente approvate per iscritto dall’altra parte (art. 1341 c.c.).',
      },
    ],
  },
  {
    slug: 'obbligazioni-e-diritti-reali',
    titolo: 'Obbligazioni e Diritti Reali',
    titoloBreve: 'Obbligazioni e Diritti Reali',
    sottotitolo: 'Inadempimenti, proprietà, servitù, usucapione, condominio',
    icona: 'chiave',
    intro:
      'Le obbligazioni e i diritti sui beni sono il cuore del diritto civile. Lo studio tutela creditori, debitori e proprietari nelle controversie che nascono dai rapporti obbligatori e dall’uso degli immobili.',
    descrizione: [
      'In materia di obbligazioni l’attività riguarda l’accertamento degli inadempimenti, la responsabilità contrattuale, le garanzie e la tutela del credito, con una valutazione preliminare dei rischi e delle prove disponibili.',
      'Sul fronte dei diritti reali lo studio assiste nelle azioni a difesa della proprietà, nelle questioni di servitù, usucapione e confini, nelle controversie condominiali e nei rapporti di vicinato, spesso a partire dalla mediazione obbligatoria.',
    ],
    servizi: [
      'Inadempimento e responsabilità contrattuale',
      'Garanzie personali e reali',
      'Azioni a tutela della proprietà e del possesso',
      'Servitù, distanze e confini',
      'Usucapione',
      'Controversie condominiali e impugnazione di delibere',
      'Comunione e divisione di beni',
    ],
    faq: [
      {
        domanda: 'Dopo quanto tempo si può usucapire un immobile?',
        risposta:
          'Di regola occorre un possesso pacifico, pubblico e continuato per vent’anni (art. 1158 c.c.); il termine è ridotto a dieci anni in presenza di un titolo idoneo trascritto e di buona fede (art. 1159 c.c.).',
      },
      {
        domanda: 'Entro quanto tempo si impugna una delibera condominiale?',
        risposta:
          'Le delibere annullabili si impugnano entro trenta giorni, decorrenti dalla deliberazione per i dissenzienti o astenuti e dalla comunicazione per gli assenti (art. 1137 c.c.). Le delibere nulle non sono soggette a questo termine.',
      },
    ],
  },
  {
    slug: 'aste-immobiliari',
    titolo: 'Aste Immobiliari',
    titoloBreve: 'Aste Immobiliari',
    sottotitolo: 'Assistenza a chi acquista all’asta e a chi subisce una procedura esecutiva',
    icona: 'martello',
    intro:
      'Acquistare un immobile all’asta può essere un’opportunità, a condizione di conoscere a fondo il bene e le regole della procedura. Lo studio accompagna l’acquirente in ogni passaggio e assiste il debitore esecutato nella tutela dei propri diritti.',
    descrizione: [
      'Prima dell’offerta vengono esaminati l’avviso di vendita, la perizia di stima e la documentazione urbanistica e catastale, per individuare eventuali difformità, vincoli, occupazioni o oneri che possano incidere sul valore dell’acquisto.',
      'Lo studio cura la presentazione dell’offerta, la partecipazione alla gara, il saldo prezzo e le attività successive fino al decreto di trasferimento e alla liberazione dell’immobile. Per chi subisce l’esecuzione, valuta le opposizioni e le possibili soluzioni concordate con i creditori.',
    ],
    servizi: [
      'Analisi di perizia, avviso di vendita e vincoli',
      'Presentazione dell’offerta e partecipazione alla gara',
      'Offerta per persona da nominare',
      'Assistenza fino al decreto di trasferimento',
      'Liberazione dell’immobile',
      'Tutela del debitore esecutato e opposizioni',
    ],
    faq: [
      {
        domanda: 'Posso visitare l’immobile prima dell’asta?',
        risposta:
          'Sì. La richiesta di visita si presenta, di norma, tramite il Portale delle Vendite Pubbliche ed è gestita dal custode giudiziario, che accompagna gli interessati nel sopralluogo.',
      },
      {
        domanda: 'È necessario un avvocato per partecipare?',
        risposta:
          'L’offerta può essere presentata anche personalmente, ma l’assistenza di un legale aiuta a valutare rischi e costi della procedura. Solo un avvocato, inoltre, può presentare un’offerta per persona da nominare.',
      },
    ],
  },
  {
    slug: 'tutela-del-patrimonio',
    titolo: 'Tutela del Patrimonio',
    titoloBreve: 'Tutela del Patrimonio',
    sottotitolo: 'Protezione dei beni personali e familiari, pianificazione del passaggio generazionale',
    icona: 'scudo',
    intro:
      'Proteggere il patrimonio significa pianificare per tempo e con strumenti leciti e adeguati. Lo studio assiste famiglie, professionisti e imprenditori nella scelta delle soluzioni più idonee alla loro situazione.',
    descrizione: [
      'L’analisi parte dalla composizione del patrimonio, dalle esigenze familiari e dai rischi professionali o imprenditoriali, per valutare strumenti come il fondo patrimoniale, i vincoli di destinazione, il trust e il patto di famiglia.',
      'Lo studio assiste anche nella difesa del patrimonio già aggredito, ad esempio contro azioni revocatorie o esecuzioni promosse dai creditori, verificando la legittimità delle iniziative e le possibili soluzioni.',
    ],
    servizi: [
      'Fondo patrimoniale',
      'Vincoli di destinazione (art. 2645-ter c.c.)',
      'Trust e affidamenti fiduciari',
      'Patto di famiglia e passaggio generazionale',
      'Difesa da azioni revocatorie',
      'Pianificazione patrimoniale e successoria',
    ],
    faq: [
      {
        domanda: 'Il fondo patrimoniale protegge da qualsiasi debito?',
        risposta:
          'No. I beni del fondo non possono essere aggrediti per debiti che il creditore sapeva contratti per scopi estranei ai bisogni della famiglia (art. 170 c.c.), ma restano esposti agli altri debiti. Inoltre l’atto può essere contestato dai creditori con l’azione revocatoria.',
      },
      {
        domanda: 'Quando è opportuno pianificare la tutela del patrimonio?',
        risposta:
          'Prima che sorgano debiti o contenziosi. Gli atti compiuti quando le pretese dei creditori sono già esistenti sono più facilmente contestabili, ad esempio con l’azione revocatoria (art. 2901 c.c.) o con lo strumento previsto dall’art. 2929-bis c.c.',
      },
    ],
  },
  {
    slug: 'recupero-crediti',
    titolo: 'Recupero Crediti',
    titoloBreve: 'Recupero Crediti',
    sottotitolo: 'Diffide, decreti ingiuntivi, esecuzioni forzate',
    icona: 'moneta',
    intro:
      'Un credito gestito tempestivamente si recupera più facilmente. Lo studio assiste privati, professionisti e imprese con una strategia calibrata sull’importo del credito e sulla solvibilità del debitore.',
    descrizione: [
      'Il percorso parte dall’esame della documentazione e, ove utile, da verifiche patrimoniali sul debitore, per valutare costi, tempi e reali possibilità di recupero.',
      'Lo studio cura la fase stragiudiziale con diffide e proposte di rientro e, se necessario, quella giudiziale: ricorso per decreto ingiuntivo, esecuzione forzata mobiliare, immobiliare o presso terzi, difesa nelle opposizioni.',
    ],
    servizi: [
      'Diffide e messe in mora',
      'Piani di rientro e accordi transattivi',
      'Ricorso per decreto ingiuntivo',
      'Pignoramento presso terzi, mobiliare e immobiliare',
      'Opposizione a decreto ingiuntivo',
      'Insinuazione nelle procedure concorsuali',
    ],
    faq: [
      {
        domanda: 'Quando è possibile chiedere un decreto ingiuntivo?',
        risposta:
          'Quando il credito è certo, liquido ed esigibile e fondato su prova scritta (fatture, contratti, riconoscimenti di debito). Il provvedimento può essere ottenuto in tempi relativamente brevi e, in presenza di determinati presupposti, essere provvisoriamente esecutivo.',
      },
      {
        domanda: 'Conviene sempre agire per il recupero di un credito?',
        risposta:
          'Non sempre. Prima di agire è utile valutare costi, tempi e possibilità concrete di soddisfazione, anche attraverso verifiche patrimoniali sul debitore.',
      },
    ],
  },
  {
    slug: 'diritto-di-famiglia-e-successioni',
    titolo: 'Diritto di Famiglia e Successioni',
    titoloBreve: 'Famiglia e Successioni',
    sottotitolo: 'Separazioni, divorzi, tutela dei minori, eredità',
    icona: 'famiglia',
    intro:
      'Le vicende familiari ed ereditarie richiedono competenza giuridica e, allo stesso tempo, discrezione e sensibilità. Lo studio accompagna il cliente nella ricerca di soluzioni equilibrate, privilegiando ove possibile gli accordi, senza rinunciare a una tutela ferma in sede giudiziale.',
    descrizione: [
      'Nel diritto di famiglia l’obiettivo è proteggere gli interessi della persona e, soprattutto, dei figli minori. Ogni situazione viene analizzata nel dettaglio: rapporti patrimoniali, regime dei beni, capacità reddituali, esigenze abitative e di cura.',
      'L’Avv. Domenico La Gatta svolge anche l’incarico di curatore speciale dei minori: su nomina dell’autorità giudiziaria, rappresenta il minore nei procedimenti in cui i suoi interessi possono non coincidere con quelli dei genitori, dando voce alle sue esigenze.',
      'In materia successoria lo studio assiste eredi e legittimari nella ricostruzione dell’asse ereditario, nella divisione dei beni e nella tutela della quota di legittima, anche attraverso la mediazione obbligatoria e, quando necessario, il giudizio.',
    ],
    servizi: [
      'Separazione consensuale e giudiziale',
      'Divorzio congiunto e contenzioso',
      'Affidamento e mantenimento dei figli',
      'Curatore speciale dei minori',
      'Assegno di mantenimento e assegno divorzile',
      'Unioni civili e convivenze di fatto',
      'Successioni testamentarie e legittime',
      'Azione di riduzione e tutela dei legittimari',
      'Divisione ereditaria',
    ],
    faq: [
      {
        domanda: 'Quanto tempo occorre per una separazione consensuale?',
        risposta:
          'Dipende dalla procedura scelta e dal carico del tribunale competente. La negoziazione assistita da avvocati consente spesso tempi più rapidi rispetto al ricorso giudiziale. Durante la consulenza vengono illustrate le alternative concretamente percorribili.',
      },
      {
        domanda: 'Chi è il curatore speciale del minore?',
        risposta:
          'È un avvocato nominato dal giudice per rappresentare il minore in giudizio quando vi è il rischio di un conflitto di interessi con i genitori o quando la tutela del minore lo richiede. Agisce nell’esclusivo interesse del minore.',
      },
      {
        domanda: 'Cosa posso fare se ritengo lesa la mia quota di legittima?',
        risposta:
          'Il legittimario leso può esercitare l’azione di riduzione, previo tentativo obbligatorio di mediazione. È importante verificare per tempo i termini di prescrizione e ricostruire con precisione donazioni e disposizioni testamentarie.',
      },
    ],
  },
];

export const areaPerTitolo = (titolo: string) => aree.find((a) => a.titolo === titolo);
