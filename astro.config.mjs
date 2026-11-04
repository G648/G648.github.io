import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: troque pelo seu domínio final.
// GitHub Pages em usuario.github.io  -> site: 'https://usuario.github.io', base: '/'
// GitHub Pages em usuario.github.io/portfolio -> site: 'https://usuario.github.io', base: '/portfolio'
// Domínio próprio -> site: 'https://seudominio.com', base: '/'
export default defineConfig({
  site: 'https://SEU-USUARIO.github.io',
  base: '/',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: { prefixDefaultLocale: true },
  },
  redirects: {
    '/': '/pt/',
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', en: 'en-US' },
      },
    }),
  ],
});
