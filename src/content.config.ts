import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Estudos de caso.
 *
 * Caminho = idioma + slug:   src/content/cases/pt/churn-telecom.md
 *                            src/content/cases/en/churn-telecom.md
 *
 * Use o MESMO nome de arquivo nos dois idiomas para o seletor de idioma
 * levar o leitor ao caso equivalente.
 */
const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    /** Uma frase. Aparece no card e no preview do LinkedIn. */
    summary: z.string(),
    /** Frase-resultado curta e numérica. Ex.: "Churn caiu 18% em dois trimestres". */
    headline: z.string(),
    areas: z.array(z.enum(['bi', 'engineering', 'ds', 'ai'])).nonempty(),
    stack: z.array(z.string()).default([]),
    role: z.string(),
    period: z.string(),
    /** Setor ou tipo de cliente, sem expor o nome se houver NDA. */
    context: z.string(),
    /** Até 3 números. Viram os blocos de destaque no topo do caso. */
    impact: z
      .array(z.object({ value: z.string(), label: z.string() }))
      .max(3)
      .default([]),
    /**
     * Desenho do card quando não há print em `dashboard`.
     * Sem valor, sai da primeira área: bi = dashboard, engineering e ai =
     * pipeline, ds = model.
     */
    kind: z.enum(['dashboard', 'pipeline', 'model', 'map', 'series']).optional(),
    /** Link de onde vieram os dados. Vira link na linha "Dados" do card. */
    source: z.string().url().optional(),
    repo: z.string().url().optional(),
    /** Estrelas do repositório, mostradas no botão do GitHub. */
    stars: z.number().int().nonnegative().optional(),
    demo: z.string().url().optional(),
    /**
     * Print do painel/produto, exibido dentro de um monitor desenhado em CSS.
     * `src` é um caminho dentro de public/ — ex.: '/paineis/cambios.png'.
     * Confira o que aparece na imagem antes de usar: print de ferramenta
     * interna costuma carregar código, nome e identificador sem você notar.
     */
    dashboard: z
      .object({
        src: z.string(),
        alt: z.string(),
        caption: z.string().optional(),
        ratio: z.string().optional(),
      })
      .optional(),
    /** true mostra o aviso de confidencialidade. */
    confidential: z.boolean().default(false),
    featured: z.boolean().default(false),
    /** Menor aparece primeiro. */
    order: z.number().default(99),
    draft: z.boolean().default(false),
    published: z.coerce.date(),
  }),
});

export const collections = { cases };
