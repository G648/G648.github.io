---
title: '[EXEMPLO] Agente de triagem de tickets de suporte'
summary: 'Classificação e roteamento automático de tickets com LLM, com avaliação contínua e um caminho de escape para humano em caso de dúvida.'
headline: 'Tempo até o primeiro atendimento caiu 71%'
areas: ['ai', 'ds']
stack: ['Python', 'Claude API', 'FastAPI', 'PostgreSQL', 'Docker', 'Streamlit']
role: 'Consultor (projeto fechado)'
period: '2025 · 7 semanas'
context: 'SaaS B2B, ~3 mil tickets/mês'
impact:
  - value: '-71%'
    label: 'tempo até o primeiro atendimento'
  - value: '91%'
    label: 'acerto no roteamento (medido em amostra cega)'
  - value: 'R$ 0,04'
    label: 'custo por ticket classificado'
confidential: true
order: 3
draft: true
published: 2025-06-10
---

## Contexto

Todo ticket caía numa fila única e um analista sênior gastava a primeira hora do
dia distribuindo manualmente para os times de cobrança, bug, dúvida de uso e
pedido de feature. Tickets críticos esperavam atrás de dúvidas triviais.

## O problema

Antes de propor IA, testei o óbvio: **classificador de palavras-chave**. Ele
acertou 58% dos casos. Um modelo clássico de texto (TF-IDF + regressão logística)
treinado no histórico chegou a 74%, mas errava feio justamente nos tickets
ambíguos — que eram os caros.

O gargalo não era volume, era **nuance**. "O relatório não fecha" pode ser bug,
dúvida de uso ou erro de cadastro do cliente, e a diferença está no contexto.
Esse é o caso em que um LLM ganha de verdade — e eu só cheguei nele depois de
provar que as alternativas baratas não resolviam.

## Abordagem

1. **Conjunto de avaliação primeiro.** Antes de qualquer prompt, rotulei 400
   tickets à mão com dois analistas, resolvendo discordâncias em conversa. Sem
   esse conjunto, "melhorar o prompt" é opinião.
2. **Prompt com a taxonomia do cliente**, não uma genérica. Cada categoria veio
   com dois exemplos reais de fronteira — o que é e o que *não* é.
3. **Saída estruturada e obrigatória**: categoria, urgência, time de destino,
   confiança e uma justificativa de uma linha. A justificativa não é enfeite: é
   o que permite auditar o erro depois.
4. **Caminho de escape.** Confiança abaixo de 0,7 não é roteado — vai para uma
   fila de revisão humana. Preferi deixar 12% dos tickets para o humano do que
   entregar 100% com erro silencioso.

## O que eu construí

- Serviço em FastAPI com o pipeline de classificação, retentativa com
  degradação e limite de custo por dia.
- Tabela de log com entrada, saída, confiança, custo e latência de **toda**
  chamada. É o que permitiu medir deriva de qualidade semana a semana.
- Painel em Streamlit para o líder de suporte: acurácia por categoria,
  volume na fila de revisão e custo acumulado do mês.
- Rotina semanal de avaliação rodando o conjunto rotulado contra a versão atual
  do prompt, com o resultado versionado no repositório.

## Resultado

| Métrica | Antes | Depois |
| --- | --- | --- |
| Tempo até primeiro atendimento | 4h 20min | 1h 15min |
| Acerto no roteamento | 58% (palavra-chave) | 91% |
| Hora/dia do analista sênior em triagem | 1h | 10min (só a fila de revisão) |

## O que eu faria diferente

- **Teria negociado a taxonomia antes de construir.** Duas categorias se
  sobrepunham de forma irreconciliável e nenhum prompt resolveria isso. Gastei
  uma semana tentando antes de aceitar que o problema era de definição.
- **Medir custo por categoria, não só no total.** Descobri tarde que os tickets
  longos de bug consumiam 4x mais tokens — e eram 30% do volume.
- **Avaliação com juiz automático é atalho perigoso.** Testei usar um LLM para
  avaliar o próprio roteamento. Concordava com o humano 88% das vezes, o que
  parece bom até você notar que os 12% de discordância eram exatamente os casos
  de fronteira que importavam.
