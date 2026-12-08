// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Change SITE_URL in Vercel env if the domain changes (e.g. ensobuilders.com).
const site = process.env.SITE_URL ?? 'https://www.ensobuilders.es';

export default defineConfig({
  site,
  output: 'static', // every page prerendered; only /api/enquiry runs on demand
  adapter: vercel(),
  trailingSlash: 'never',
  redirects: {
    '/whole-home-renovation': '/home-renovation',
  },
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !['/partners', '/thank-you', '/legal-notice', '/privacy-policy', '/sv'].some((p) => page.includes(p)),
      
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
