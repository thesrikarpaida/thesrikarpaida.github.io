// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://thesrikarpaida.github.io',
  // Short links: rm-fr.dev/<slug> forwards to an external URL.
  // GitHub Pages is static, so each entry builds to a tiny meta-refresh page.
  // Keep the plain string form (301): a 302 adds a 2 second delay.
  // Don't reuse a slug that is already a page or a Pages repo name (e.g. /digest).
  redirects: {
    '/linkedin': 'https://www.linkedin.com/in/srikarpaida',
    '/github': 'https://github.com/thesrikarpaida',
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        usePolling: true,
        interval: 1000,
      },
      hmr: {
        overlay: true,
      },
    },
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },

  integrations: [react()]
});
