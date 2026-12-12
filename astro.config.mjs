// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/**
 * URL pubblico del sito: UNICO punto da modificare quando si collega il dominio definitivo.
 * Viene usato per sitemap, robots.txt, link canonici e QR code (tramite Astro.site).
 */
const SITE_URL = 'https://studio-legale-la-gatta.vercel.app';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  redirects: {
    '/chi-sono': '/chi-siamo',
    // vecchie aree di attività, sostituite nella revisione del dicembre 2026
    '/aree-di-attivita/contrattualistica-e-recupero-crediti': '/aree-di-attivita/contrattualistica-e-consulenza-aziendale',
    '/aree-di-attivita/diritto-immobiliare-e-condominiale': '/aree-di-attivita/obbligazioni-e-diritti-reali',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
