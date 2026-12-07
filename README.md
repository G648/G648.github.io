# Portfólio de dados

Site estático bilíngue (PT/EN) construído com [Astro](https://astro.build).
Serve a dois públicos ao mesmo tempo: recrutador que precisa te achar e avaliar
rápido, e cliente que quer contratar consultoria.

---

## Rodar na sua máquina

```bash
npm install
npm run dev
```

Abre em <http://localhost:4321>. Salvou um arquivo, o navegador recarrega sozinho.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor local, com rascunhos visíveis |
| `npm run build` | Gera o site final em `dist/` (sem rascunhos) |
| `npm run preview` | Serve o `dist/` para conferir antes de publicar |
| `npm run og` | Regenera `public/og.png` (cartão do LinkedIn/WhatsApp) |

---

## Os arquivos que você edita

### 1. `src/consts.ts` — quem você é

Seu nome, contatos, números da primeira tela, stack, oferta de consultoria e
trajetória. **Todo placeholder está marcado com `TODO`.** Procure por `TODO` no
arquivo e não sobra nenhum.

```bash
grep -rn "TODO" src/
```

### 2. `src/content/cases/` — seus projetos

Um arquivo Markdown por projeto, por idioma:

```
src/content/cases/
├── pt/
│   └── churn-telecom.md
└── en/
    └── churn-telecom.md     <- MESMO nome de arquivo
```

O nome do arquivo é a URL (`/pt/projetos/churn-telecom`) e é o que liga as duas
versões no seletor de idioma. Use o mesmo nos dois.

### 3. `astro.config.mjs` — o endereço do site

Uma linha, explicada na seção de publicação abaixo.

---

## Criar um estudo de caso

Copie `src/content/cases/pt/churn-telecom.md` e reescreva. O cabeçalho
(frontmatter) controla o card, os filtros e os números grandes do topo:

```yaml
---
title: 'Previsão de churn em telecom'
summary: 'Uma frase. Aparece no card e no preview do LinkedIn.'
headline: 'Churn voluntário caiu 18% em dois trimestres'  # o resultado, numérico
areas: ['ds', 'bi']        # bi | engineering | ds | ai  (vira filtro)
stack: ['Python', 'dbt']
role: 'Analista de dados sênior'
period: '2024 · 5 meses'
context: 'Telecom B2C, ~400 mil assinantes'
impact:                    # até 3 — viram os blocos grandes verdes
  - value: '-18%'
    label: 'churn voluntário na base tratada'
repo: 'https://github.com/usuario/projeto'   # opcional
stars: 12                  # opcional — estrelas no botão do GitHub
demo: 'https://...'                          # opcional
source: 'https://...'      # opcional — de onde vieram os dados (vira link)
kind: 'model'              # opcional — desenho do card: dashboard | pipeline
                           #   | model | map | series. Sem ele, sai da 1ª área.
dashboard:                 # opcional — print no lugar do desenho
  src: '/paineis/meu-painel.png'
  alt: 'O que aparece no print'
  ratio: '16 / 9'
confidential: true         # mostra o aviso de dados alterados
featured: true             # aparece na home
order: 1                   # menor primeiro
draft: false               # true = só no dev, não publica
published: 2024-09-20
---
```

### A estrutura que funciona

Os três exemplos seguem a mesma espinha, e ela existe por um motivo: recrutador
lê os primeiros 20 segundos, cliente lê o resultado, e técnico lê o meio.

| Seção | O que vai nela |
| --- | --- |
| **Contexto** | O negócio, não a tecnologia. Qual decisão estava travada. |
| **O problema** | Por que o óbvio não resolvia. Mostre o que você descartou. |
| **Abordagem** | Como você pensou. Inclua o baseline que teve de ser batido. |
| **O que eu construí** | O entregável concreto. Aqui entra a stack. |
| **Resultado** | Número, de preferência em tabela antes/depois. |
| **O que eu faria diferente** | O que mais impressiona. Mostra senioridade real. |

> A seção final é a que mais rende em entrevista. Quem só lista acertos parece
> júnior; quem sabe o que errou e por quê, não.

### Projeto sob NDA

Use `confidential: true` e troque os números absolutos por relativos
("receita de 7 dígitos" em vez do valor, "-18%" em vez do churn real).
Arquitetura, método e decisões técnicas não são confidenciais — e são
justamente o que o avaliador quer ver.

### Rascunhos

`draft: true` aparece no `npm run dev` e some no `npm run build`. É assim que os
três exemplos estão hoje: **nenhum projeto fictício vai para o ar por acidente.**

Para conferir como o site fica com rascunhos já no formato final:

```bash
PUBLIC_SHOW_DRAFTS=true npm run build && npm run preview
```

---

## Publicar no GitHub Pages

### 1. Ajuste o endereço em `astro.config.mjs`

| Onde o site vai ficar | `site` | `base` |
| --- | --- | --- |
| `usuario.github.io` (repo com esse nome) | `'https://usuario.github.io'` | `'/'` |
| `usuario.github.io/portfolio` | `'https://usuario.github.io'` | `'/portfolio'` |
| Domínio próprio | `'https://seudominio.com'` | `'/'` |

### 2. Suba para o GitHub

```bash
git add -A && git commit -m "Portfólio inicial"
```

```bash
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git && git push -u origin main
```

### 3. Ligue o Pages

No GitHub: **Settings → Pages → Source → GitHub Actions**.

Pronto. A partir daí, todo `git push` na `main` republica o site sozinho
(`.github/workflows/deploy.yml`).

### Domínio próprio

Crie `public/CNAME` com uma linha — `seudominio.com` — e aponte o DNS para o
GitHub Pages. Depois atualize `site` no `astro.config.mjs`.

---

## Antes de divulgar o link

- [ ] Nenhum `TODO` sobrando: `grep -rn "TODO" src/`
- [ ] Pelo menos **2 casos reais** com `draft: false`
- [ ] Exemplos `[EXEMPLO]` apagados de `src/content/cases/`
- [ ] `npm run og` rodado depois de colocar seu nome real
- [ ] `public/cv.pdf` no lugar (botão na página Sobre)
- [ ] `site` correto no `astro.config.mjs`
- [ ] Link testado no [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)

---

## Estrutura

```
src/
├── consts.ts              # SEUS DADOS — comece aqui
├── content.config.ts      # schema dos estudos de caso
├── content/cases/{pt,en}/ # os projetos, em Markdown
├── i18n/                  # dicionário PT/EN e utilidades de rota
├── lib/cases.ts           # consulta e ordenação dos casos
├── styles/global.css      # tokens de cor, tipografia, componentes base
├── components/
│   └── pages/             # o conteúdo de cada página, usado pelos dois idiomas
├── layouts/BaseLayout.astro  # <head>, SEO, hreflang, JSON-LD
└── pages/{pt,en}/         # rotas — arquivos finos que só chamam os componentes
```

As páginas em `pages/pt/` e `pages/en/` são de três linhas de propósito: o
conteúdo mora uma vez só em `components/pages/`, e o idioma sai da URL. Para
adicionar uma página nova, crie o componente e dois arquivos de rota.

### Onde mexer no visual

Quase tudo sai de `src/styles/global.css`. As cores são variáveis CSS no topo do
arquivo, com um bloco para o tema escuro e outro para o claro — troque
`--accent` e o site inteiro muda de cor.
