import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Publicado em https://g648.github.io (repositório G648/G648.github.io).
// Se um dia migrar para domínio próprio: troque `site` e crie public/CNAME.
// Se mudar para um repositório comum (ex.: G648/portfolio), o endereço vira
// https://g648.github.io/portfolio e `base` precisa virar '/portfolio'.
export default defineConfig({
  site: 'https://g648.github.io',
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
