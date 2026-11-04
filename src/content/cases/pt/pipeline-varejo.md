---
title: '[EXEMPLO] Plataforma de dados para varejo multicanal'
summary: 'Substituí 40 planilhas e um banco de relatórios por uma camada analítica versionada, testada e atualizada de hora em hora.'
headline: 'Fechamento mensal saiu de 9 dias para 4 horas'
areas: ['engineering', 'bi']
stack: ['dbt', 'Airflow', 'Snowflake', 'Python', 'Docker', 'Metabase']
role: 'Engenheiro de dados (líder técnico)'
period: '2023 — 2024 · 8 meses'
context: 'Varejo, 120 lojas + e-commerce'
impact:
  - value: '9d → 4h'
    label: 'tempo de fechamento mensal'
  - value: '94%'
    label: 'cobertura de testes nos modelos críticos'
  - value: '-62%'
    label: 'custo de armazenamento após remodelagem'
confidential: true
featured: true
order: 2
draft: true
published: 2024-04-15
---

## Contexto

Cada diretoria tinha sua própria "verdade". Faturamento do financeiro nunca
batia com o do comercial, e as duas discordavam do e-commerce. O time de BI
gastava a primeira semana de cada mês reconciliando números em vez de analisá-los.

A causa raiz não era técnica, era de governança: **não existia um lugar onde a
definição de "venda" estivesse escrita uma única vez.**

## O problema

Três sistemas de origem (ERP, PDV das lojas, plataforma de e-commerce), cada um
com sua granularidade, seu fuso horário e sua regra de devolução. As planilhas
que colavam isso eram mantidas por quatro pessoas diferentes, nenhuma delas
sabendo o que as outras consideravam como cancelamento.

## Abordagem

Modelagem em camadas, sem atalho:

- **`staging`** — um modelo por tabela de origem. Só renomeia, tipa e limpa.
  Nenhuma regra de negócio aqui. Nenhuma.
- **`intermediate`** — onde as três origens viram um conceito só. É aqui que
  mora a definição de venda líquida, e ela existe em **um** arquivo.
- **`marts`** — tabelas por domínio de negócio (vendas, estoque, clientes),
  modeladas para a pergunta que o usuário faz, não para o formato da origem.

### O que destravou de verdade

Antes de escrever o primeiro modelo, passei duas semanas em entrevistas com as
quatro pessoas que mantinham as planilhas, documentando cada divergência. O
resultado foi um documento de 11 definições conflitantes levado para uma reunião
com os três diretores. Eles decidiram. **Eu só implementei a decisão.**

Esse documento foi mais importante para o projeto do que qualquer linha de dbt.

## O que eu construí

- 80 modelos dbt com testes de unicidade, integridade referencial e ranges de
  valor nas camadas críticas. CI no GitHub rodando `dbt build` em cada PR.
- DAGs no Airflow com ingestão incremental de hora em hora, idempotente — se
  reexecutar a mesma janela, o resultado é o mesmo.
- Remodelagem das tabelas grandes com particionamento por data e clustering por
  loja. Foi o que cortou 62% do custo de armazenamento e consulta.
- Alertas no Slack com contexto: qual modelo falhou, qual teste, qual a última
  execução boa e quem é o dono daquele domínio.
- `dbt docs` publicado internamente, com descrição em cada coluna de mart.

## Resultado

O fechamento mensal passou de nove dias de reconciliação manual para quatro
horas de validação. O ganho mais duradouro, porém, foi outro: as reuniões de
diretoria pararam de discutir se o número estava certo e passaram a discutir o
que fazer com ele.

## O que eu faria diferente

- **Teria entregue um mart primeiro, não a camada toda.** Levei três meses até
  o primeiro painel novo no ar. Foi tempo demais sem nada visível para a
  diretoria — quase perdi o patrocínio no meio do caminho.
- **Testes de volume desde o dia um.** Descobri tarde que uma origem simplesmente
  parava de enviar dados nos fins de semana sem erro nenhum. Um teste de
  contagem mínima por dia teria pego isso em semanas, não em meses.
- **Documentação de coluna é trabalho de produto, não de engenharia.** Escrevi
  as 300 descrições sozinho. Deveria ter feito as áreas escreverem as suas.
