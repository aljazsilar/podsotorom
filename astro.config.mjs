// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served at the custom domain podsotorom.si (DNS -> GitHub Pages), root path.
// If the custom domain is ever removed, switch back to the default
// https://aljazsilar.github.io/podsotorom project-pages URL and set base: '/podsotorom'.
// https://astro.build/config
export default defineConfig({
  site: 'https://podsotorom.si',
  integrations: [sitemap()],
});
