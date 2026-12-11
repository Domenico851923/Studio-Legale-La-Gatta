/**
 * Dati dello studio — UNICO punto da modificare per aggiornare
 * contatti e informazioni obbligatorie (art. 17 e art. 35 Codice Deontologico Forense).
 * I valori tra [parentesi quadre] sono segnaposto da completare prima della pubblicazione.
 */
export const site = {
  nome: 'Studio Legale Avv. Domenico La Gatta',
  avvocato: 'Avv. Domenico La Gatta',
  titoloBreve: 'Avv. Domenico La Gatta',
  descrizione:
    'Studio Legale Avv. Domenico La Gatta: assistenza in diritto civile — famiglia e successioni, responsabilità civile e risarcimento danni, contratti e recupero crediti, diritto immobiliare e condominiale.',

  // Foto dell'avvocato: inserire il file in /public/images/ e indicare il percorso,
  // es. '/images/avv-domenico-la-gatta.jpg'. Con null viene mostrato un segnaposto elegante.
  foto: null as string | null,

  contatti: {
    indirizzo: '[Via G. Porzio n.4 Centro Direzionale]',
    cap: '[80143]',
    citta: '[Napoli]',
    provincia: '[NA]',
    telefono: '[+39 3314515482]',
    email: '[info.studiolegaledlg@gmail.com]',
    pec: '[studiolegale.lagatta@pec.it]',
    orari: 'Lun – Ven, 9:00 – 13:00 / 15:00 – 19:00 · su appuntamento',
  },

  // Dati obbligatori (art. 17 CDF, L. 247/2012 e D.M. 22 settembre 2016)
  deontologia: {
    ordine: "Ordine degli Avvocati di Nola",
    iscrizione: '',
    piva: '07963801217',
    codiceFiscale: '',
    polizzaCompagnia: '',
    polizzaNumero: '',
    polizzaMassimale: '',
  },

  // Endpoint del modulo contatti (es. Formspree, Getform, Netlify Forms o un backend proprio).
  // Finché è vuoto, il modulo apre il client di posta con i dati compilati.
  formEndpoint: '',

  // Query testuale per la mappa (Google Maps). Caricata solo dopo il consenso dell’utente.
  mappaQuery: '[Via G. Porzio n. 4 Napoli]',
} as const;

export const navigazione = [
  { href: '/', label: 'Home' },
  { href: '/chi-sono', label: 'Chi Sono' },
  { href: '/aree-di-attivita', label: 'Aree di Attività' },
  { href: '/blog', label: 'Giurisprudenza' },
  { href: '/contatti', label: 'Contatti' },
];
