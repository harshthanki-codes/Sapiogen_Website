// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Canonical origin, used for canonical/OG URLs, the sitemap and robots.txt.
 * SITE_URL wins (set it for a custom domain); on Vercel the project's production
 * domain is picked up automatically; otherwise the current production URL.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : 'https://sapiogen-website.vercel.app');

// Static output: the site needs no server. Deploys as plain files on Vercel or any CDN.
export default defineConfig({
  site,
  output: 'static',
  compressHTML: true,
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
  // Keep scripts in files (never inlined) so the CSP in vercel.json can use script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
});
