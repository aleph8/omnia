import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.PAGES_ORIGIN || undefined;

export default defineConfig({
  output: 'static',
  site,
  base: process.env.PAGES_BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: site ? [sitemap()] : [],
});
