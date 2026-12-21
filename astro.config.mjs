// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output: the homepage needs no server. Deploys as plain files on Vercel/Netlify/any CDN.
export default defineConfig({
  site: 'https://sapiogen-ai-homepage.vercel.app',
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
});
