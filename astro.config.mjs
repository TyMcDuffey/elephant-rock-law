import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set to the real domain the day you buy it.
export default defineConfig({
  site: 'https://elephantrocklaw.com',
  integrations: [sitemap()],
});
