/**
 * Fotografie dell'Avv. Domenico La Gatta (src/assets/images/), ottimizzate in build da astro:assets.
 * Le copertine degli articoli restano quelle tematiche di src/data/immagini.ts.
 */
import autoreLibro from '../assets/images/autore-libro.jpg';
import scrivaniaBlu from '../assets/images/studio-scrivania-blu.jpg';
import figuraInteraGrigio from '../assets/images/studio-figura-intera-grigio.jpg';

export const foto = {
  /** Ritratto con libro: foto autore negli articoli (riga sotto il titolo e box autore) e sezione "Lo Studio" in Home. */
  autore: {
    src: autoreLibro,
    alt: "Ritratto dell'Avv. Domenico La Gatta con un libro aperto, accanto a una finestra",
  },
  /** Alla scrivania in doppiopetto blu: foto in alto nella Home (FotoAvvocato.astro). */
  studio: {
    src: scrivaniaBlu,
    alt: "L'Avv. Domenico La Gatta seduto alla scrivania dello studio, tra librerie e codici",
  },
  /** In piedi in doppiopetto grigio: profilo nella pagina Chi Siamo. */
  profilo: {
    src: figuraInteraGrigio,
    alt: "L'Avv. Domenico La Gatta in piedi nello studio, appoggiato alla scrivania",
  },
} as const;
