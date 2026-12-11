// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.hagalecrm.com',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
    }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
  compressHTML: true,
});
