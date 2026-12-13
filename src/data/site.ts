/**
 * Dati dello studio — UNICO punto da modificare per aggiornare
 * contatti e informazioni obbligatorie (art. 17 e art. 35 Codice Deontologico Forense).
 * I valori tra [parentesi quadre] sono segnaposto da completare prima della pubblicazione.
 */
export const site = {
  nome: 'Studio Legale Avv. Domenico La Gatta',
  avvocato: 'Avv. Domenico La Gatta',
  titoloBreve: 'Avv. Domenico La Gatta',
  // Nome con cui il sito deve comparire su Google (titolo, og:site_name, dati strutturati)
  nomeSeo: 'Avv. Domenico La Gatta',
  descrizione:
    "Studio Legale dell'Avv. Domenico La Gatta (Avvocato La Gatta). Consulenza preventiva e difesa in giudizio in diritto civile per privati, famiglie e imprese, con metodo rigoroso e trasparenza.",

  // Foto dell'avvocato per la home: copiare il file in public/images/ con questo nome
  // (formato verticale consigliato 4:5, es. 1200×1500 px, JPG ottimizzato sotto i 300 KB).
  // Finché il file non esiste viene mostrata una cornice decorativa senza testo.
  foto: '/images/avv-domenico-la-gatta.jpg' as string | null,

  contatti: {
    indirizzo: 'Via G. Porzio n. 4, Centro Direzionale',
    cap: '80143',
    citta: 'Napoli',
    provincia: 'NA',
    telefono: '+39 331 451 5482',
    email: 'info.studiolegaledlg@gmail.com',
    pec: 'studiolegale.lagatta@pec.it',
    // Numero WhatsApp in formato internazionale senza + né spazi (usato per https://wa.me/...)
    whatsapp: '393314515482',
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

  // Profili social: incollare l'indirizzo completo (https://...). Finché un campo è vuoto la sua icona non compare.
  social: {
    linkedin: 'https://www.linkedin.com/in/domenico-la-gatta-57238631/',
    facebook: 'https://www.facebook.com/profile.php?id=100054495578852',
  },

  // Endpoint del modulo contatti (es. Formspree, Getform, Netlify Forms o un backend proprio).
  // Finché è vuoto, il modulo apre il client di posta con i dati compilati.
  formEndpoint: '',

  // Query testuale per la mappa (Google Maps). Caricata solo dopo il consenso dell’utente.
  mappaQuery: 'Via G. Porzio 4, Centro Direzionale, Napoli',
} as const;

export const navigazione = [
  { href: '/', label: 'Home' },
  { href: '/chi-siamo', label: 'Chi Siamo' },
  { href: '/aree-di-attivita', label: 'Aree di Attività' },
  { href: '/blog', label: 'Giurisprudenza' },
  { href: '/contatti', label: 'Contatti' },
];
