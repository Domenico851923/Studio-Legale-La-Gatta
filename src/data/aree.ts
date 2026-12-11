export interface Area {
  slug: string;
  titolo: string;
  titoloBreve: string;
  sottotitolo: string;
  icona: 'famiglia' | 'danni' | 'contratti' | 'immobili';
  intro: string;
  descrizione: string[];
  servizi: string[];
  faq: { domanda: string; risposta: string }[];
}

export const aree: Area[] = [
  {
    slug: 'diritto-di-famiglia-e-successioni',
    titolo: 'Diritto di Famiglia e Successioni',
    titoloBreve: 'Famiglia e Successioni',
    sottotitolo: 'Separazioni, divorzi, affidamento dei figli, eredità',
    icona: 'famiglia',
    intro:
      'Le vicende familiari ed ereditarie richiedono competenza giuridica e, allo stesso tempo, discrezione e sensibilità. Lo studio accompagna il cliente nella ricerca di soluzioni equilibrate, privilegiando ove possibile gli accordi, senza rinunciare a una tutela ferma in sede giudiziale.',
    descrizione: [
      'Nel diritto di famiglia l’obiettivo è proteggere gli interessi della persona e, soprattutto, dei figli minori. Ogni situazione viene analizzata nel dettaglio: rapporti patrimoniali, regime dei beni, capacità reddituali, esigenze abitative e di cura.',
      'In materia successoria lo studio assiste eredi e legittimari nella ricostruzione dell’asse ereditario, nella divisione dei beni e nella tutela della quota di legittima, anche attraverso la mediazione obbligatoria e, quando necessario, il giudizio.',
    ],
    servizi: [
      'Separazione consensuale e giudiziale',
      'Divorzio congiunto e contenzioso',
      'Negoziazione assistita in materia familiare',
      'Affidamento e mantenimento dei figli',
      'Assegno di mantenimento e assegno divorzile',
      'Unioni civili e convivenze di fatto',
      'Successioni testamentarie e legittime',
      'Azione di riduzione e tutela dei legittimari',
      'Divisione ereditaria e comunione',
    ],
    faq: [
      {
        domanda: 'Quanto tempo occorre per una separazione consensuale?',
        risposta:
          'Dipende dalla procedura scelta e dal carico del tribunale competente. La negoziazione assistita da avvocati consente spesso tempi più rapidi rispetto al ricorso giudiziale. Durante la consulenza vengono illustrate le alternative concretamente percorribili.',
      },
      {
        domanda: 'Cosa posso fare se ritengo lesa la mia quota di legittima?',
        risposta:
          'Il legittimario leso può esercitare l’azione di riduzione, previo tentativo obbligatorio di mediazione. È importante verificare per tempo i termini di prescrizione e ricostruire con precisione donazioni e disposizioni testamentarie.',
      },
    ],
  },
  {
    slug: 'responsabilita-civile-e-risarcimento-danni',
    titolo: 'Responsabilità Civile e Risarcimento Danni',
    titoloBreve: 'Responsabilità e Danni',
    sottotitolo: 'Sinistri, responsabilità professionale e sanitaria, danno alla persona',
    icona: 'danni',
    intro:
      'Chi subisce un danno ha diritto a un risarcimento integrale, documentato e giuridicamente fondato. Lo studio segue la pratica dalla raccolta delle prove fino alla definizione stragiudiziale o alla sentenza.',
    descrizione: [
      'La quantificazione del danno, patrimoniale e non patrimoniale, richiede un’analisi rigorosa delle tabelle di riferimento, della documentazione medica e degli orientamenti della Corte di Cassazione. Lo studio si avvale, ove necessario, di consulenti tecnici e medico-legali.',
      'L’assistenza riguarda sia il danneggiato sia il soggetto chiamato a rispondere, con particolare attenzione ai profili assicurativi e ai termini di prescrizione.',
    ],
    servizi: [
      'Risarcimento danni da sinistro stradale',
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
          'I termini di prescrizione variano: in linea generale cinque anni per l’illecito extracontrattuale e due anni per i danni da circolazione stradale, salvo ipotesi particolari. È opportuno rivolgersi a un legale il prima possibile.',
      },
      {
        domanda: 'Come viene quantificato il danno non patrimoniale?',
        risposta:
          'Si fa riferimento a criteri tabellari elaborati dalla giurisprudenza, personalizzati in base alle circostanze concrete del caso e alle conseguenze effettivamente subite dalla persona.',
      },
    ],
  },
  {
    slug: 'contrattualistica-e-recupero-crediti',
    titolo: 'Contrattualistica e Recupero Crediti',
    titoloBreve: 'Contratti e Crediti',
    sottotitolo: 'Redazione e revisione di contratti, inadempimenti, recupero del credito',
    icona: 'contratti',
    intro:
      'Un contratto ben scritto previene il contenzioso; un credito gestito tempestivamente si recupera più facilmente. Lo studio assiste privati, professionisti e imprese in entrambe le fasi.',
    descrizione: [
      'La consulenza contrattuale comprende la redazione, la revisione e la negoziazione di accordi, con attenzione alla chiarezza delle clausole, alla ripartizione dei rischi e alla tutela in caso di inadempimento.',
      'Nel recupero crediti lo studio valuta la strategia più efficace in relazione alla solvibilità del debitore: diffida, decreto ingiuntivo, esecuzione forzata mobiliare, immobiliare o presso terzi.',
    ],
    servizi: [
      'Redazione e revisione di contratti',
      'Contratti di compravendita, appalto, fornitura',
      'Risoluzione per inadempimento',
      'Diffide e messe in mora',
      'Ricorso per decreto ingiuntivo',
      'Esecuzione forzata e pignoramento presso terzi',
      'Opposizione a decreto ingiuntivo',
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
    slug: 'diritto-immobiliare-e-condominiale',
    titolo: 'Diritto Immobiliare e Condominiale',
    titoloBreve: 'Immobiliare e Condominio',
    sottotitolo: 'Locazioni, compravendite, condominio, diritti reali',
    icona: 'immobili',
    intro:
      'La casa e gli immobili rappresentano spesso il patrimonio più importante. Lo studio offre assistenza nelle operazioni immobiliari e nella gestione delle controversie condominiali e locative.',
    descrizione: [
      'L’attività comprende la verifica preliminare di compravendite e contratti preliminari, la redazione di contratti di locazione e la gestione delle relative controversie, compresi gli sfratti per morosità e per finita locazione.',
      'In ambito condominiale lo studio assiste condòmini e amministratori nell’impugnazione delle delibere assembleari, nelle questioni relative alle parti comuni, alle spese e ai rapporti di vicinato.',
    ],
    servizi: [
      'Contratti preliminari e compravendite',
      'Locazioni abitative e commerciali',
      'Sfratto per morosità e per finita locazione',
      'Impugnazione di delibere condominiali',
      'Ripartizione delle spese condominiali',
      'Servitù, usucapione e azioni a tutela della proprietà',
      'Vizi e difformità dell’immobile',
    ],
    faq: [
      {
        domanda: 'Entro quanto tempo si impugna una delibera condominiale?',
        risposta:
          'Le delibere annullabili si impugnano entro trenta giorni, decorrenti dalla data della deliberazione per i dissenzienti o astenuti e dalla comunicazione per gli assenti (art. 1137 c.c.). Le delibere nulle sono invece impugnabili senza tale limite.',
      },
      {
        domanda: 'Cosa fare se l’inquilino non paga il canone?',
        risposta:
          'È possibile avviare il procedimento di convalida di sfratto per morosità, che consente di ottenere sia il rilascio dell’immobile sia un titolo per i canoni non pagati.',
      },
    ],
  },
];

export const areaPerTitolo = (titolo: string) => aree.find((a) => a.titolo === titolo);
