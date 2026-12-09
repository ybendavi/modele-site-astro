import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import typoFr from './scripts/typo-fr.mjs';

// Le domaine est défini ici et nulle part ailleurs (canonical, sitemap, robots, données structurées).
export default defineConfig({
  site: 'https://exemple.fr',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  markdown: { syntaxHighlight: false },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/mentions-legales/') }),
    typoFr(),
  ],
});
