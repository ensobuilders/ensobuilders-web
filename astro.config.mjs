// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Change SITE_URL in Vercel env if the domain changes (e.g. ensobuilders.com).
const site = process.env.SITE_URL ?? 'https://ensobuilders.es';

export default defineConfig({
  site,
  output: 'static', // every page prerendered; only /api/enquiry runs on demand
  adapter: vercel(),
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/partners') && !page.includes('/thank-you'),
      
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
