import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';
import type { Area } from '../consts';

export type CaseEntry = CollectionEntry<'cases'>;

/** id = "pt/churn-telecom" -> idioma */
export const caseLang = (entry: CaseEntry): string => entry.id.split('/')[0] ?? '';

/** id = "pt/churn-telecom" -> "churn-telecom" */
export const caseSlug = (entry: CaseEntry): string => entry.id.split('/').slice(1).join('/');

/**
 * Rascunhos aparecem em `npm run dev` e em builds de preview
 * (PUBLIC_SHOW_DRAFTS=true npm run build). Nunca em produção.
 */
const showDrafts =
  import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';

/** Casos de um idioma, já ordenados. */
export async function getCases(lang: Lang): Promise<CaseEntry[]> {
  const all = await getCollection('cases', (entry: CaseEntry) => {
    const isLang = caseLang(entry) === lang;
    return isLang && (showDrafts || !entry.data.draft);
  });

  return all.sort(
    (a, b) =>
      a.data.order - b.data.order ||
      b.data.published.valueOf() - a.data.published.valueOf()
  );
}

/** Destaques para a home. Cai para os primeiros N se nada estiver marcado. */
export async function getFeaturedCases(lang: Lang, limit = 3): Promise<CaseEntry[]> {
  const cases = await getCases(lang);
  const featured = cases.filter((c) => c.data.featured);
  return (featured.length > 0 ? featured : cases).slice(0, limit);
}

/** Contagem por área, para os filtros da página de projetos. */
export function countByArea(cases: CaseEntry[]): Record<Area, number> {
  const out = { bi: 0, engineering: 0, ds: 0, ai: 0 } as Record<Area, number>;
  for (const c of cases) for (const a of c.data.areas) out[a] += 1;
  return out;
}
