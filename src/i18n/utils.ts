import { ui, defaultLang, routes, type Lang, type RouteKey, type UIKey } from './ui';

const baseNoSlash = () => import.meta.env.BASE_URL.replace(/\/+$/, '');

export function getLangFromUrl(url: URL): Lang {
  const stripped = url.pathname.replace(baseNoSlash(), '');
  const [, maybeLang] = stripped.split('/');
  if (maybeLang && maybeLang in ui) return maybeLang as Lang;
  return defaultLang;
}

/** t('nav.projects') no idioma atual, com fallback para o idioma padrão. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Monta URL respeitando o `base` do astro.config (ex.: GitHub Pages em subpasta). */
export function localizedPath(lang: Lang, ...segments: string[]): string {
  const path = segments.filter(Boolean).join('/').replace(/^\/+/, '');
  const joined = `${baseNoSlash()}/${lang}/${path}`.replace(/\/{2,}/g, '/');
  return path ? joined.replace(/\/+$/, '/') : joined;
}

export const route = (lang: Lang, key: RouteKey) => routes[lang][key];

export const otherLang = (lang: Lang): Lang => (lang === 'pt' ? 'en' : 'pt');

/** Dado o caminho atual, devolve o equivalente no outro idioma. */
export function alternatePath(url: URL, from: Lang, to: Lang): string {
  const rest = url.pathname
    .replace(baseNoSlash(), '')
    .replace(new RegExp(`^/${from}`), '')
    .replace(/^\/+/, '');

  const [first, ...tail] = rest.split('/').filter(Boolean);
  if (!first) return localizedPath(to);

  const matched = (Object.keys(routes[from]) as RouteKey[]).find(
    (k) => routes[from][k] === first
  );
  const translatedFirst = matched ? routes[to][matched] : first;
  return localizedPath(to, translatedFirst, ...tail);
}
