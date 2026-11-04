---
# ============================================================
#  MODELO DE ESTUDO DE CASO — copie este arquivo para criar os seus.
#  Troque `draft: true` por `draft: false` quando o caso for real
#  e estiver pronto para o mundo ver.
# ============================================================

title: '[EXEMPLO] Previsão de churn em telecom'
# Uma frase. Aparece no card e no preview do LinkedIn.
summary: 'Modelo de churn ligado a uma régua de retenção, priorizando clientes por valor em risco em vez de probabilidade crua.'
# A frase-resultado. Curta, numérica, verificável.
headline: 'Churn voluntário caiu 18% em dois trimestres'
areas: ['ds', 'bi']
stack: ['Python', 'scikit-learn', 'XGBoost', 'BigQuery', 'dbt', 'Looker Studio']
role: 'Analista de dados sênior (ponta a ponta)'
period: '2024 · 5 meses'
context: 'Telecom B2C, ~400 mil assinantes'
# Até 3 números. Viram os blocos grandes no topo da página.
impact:
  - value: '-18%'
    label: 'churn voluntário na base tratada'
  - value: 'R$ 1,2M'
    label: 'receita recorrente preservada por ano'
  - value: '3x'
    label: 'retorno sobre o custo da campanha'
repo: 'https://github.com/seu-usuario/exemplo-churn'
confidential: true
featured: true
order: 1
draft: true
published: 2024-09-20
---

## Contexto

A empresa perdia assinantes num ritmo que o time comercial só descobria no
fechamento do mês. Existia um relatório de churn, mas ele era **retrospectivo**:
dizia quantos clientes saíram, nunca quais estavam saindo.

A régua de retenção era um disparo de desconto igual para todos os clientes que
ligavam pedindo cancelamento. Caro, reativo e indiscriminado.

## O problema

A pergunta que me trouxeram foi "dá para prever churn?". A pergunta certa era
outra: **em quem vale a pena gastar retenção?**

Isso muda tudo no desenho da solução:

- Um modelo com 90% de acurácia é inútil se os clientes que ele acerta valem R$ 30/mês.
- Um modelo mediano é ótimo se ele ordena corretamente os clientes de alto valor.
- O número que importa não é AUC, é **valor em risco recuperado por real gasto**.

## Abordagem

Comecei por um baseline burro e honesto: regra de negócio simples — cliente com
duas faturas em atraso e queda de uso. Ela já capturava parte dos casos. Qualquer
modelo teria de ganhar dela para justificar existir.

Depois, três iterações:

1. **Janela de observação.** Rótulo definido como cancelamento voluntário nos 60
   dias seguintes. Sessenta dias porque era o tempo mínimo para a régua de
   retenção agir — prever com 7 dias de antecedência não serve para nada operacional.
2. **Features de comportamento, não de cadastro.** Variação de consumo de dados,
   chamadas ao suporte, mudanças de plano, atrasos de pagamento. Cadastro (idade,
   cidade) entrou mas pesou pouco — e eu removi o que cheirava a proxy de renda
   para não construir uma régua discriminatória.
3. **Vazamento de dados.** A primeira versão deu AUC 0,94 e eu desconfiei.
   Estava usando o campo `motivo_contato`, preenchido pelo atendente *durante* a
   ligação de cancelamento. Removido, o AUC caiu para 0,81 — e ficou real.

### Modelo

XGBoost venceu a regressão logística por margem pequena (AUC 0,81 contra 0,78),
mas o fator decisivo foi outro: a calibração. Usei `CalibratedClassifierCV`
porque a saída precisava ser uma **probabilidade utilizável**, não um score
arbitrário. A régua multiplica probabilidade por receita mensal do cliente para
gerar o valor em risco — isso só funciona se a probabilidade for honesta.

## O que eu construí

- Pipeline em `dbt` montando a tabela de features com uma linha por cliente
  por dia, com testes de unicidade e de nulos em cada camada.
- Treino e scoring diários orquestrados, escrevendo em uma tabela que o CRM
  consome de manhã.
- Um painel para o time de retenção com uma única pergunta respondida:
  *quem eu ligo hoje?* — lista ordenada por valor em risco, com o motivo
  principal de cada caso e o histórico da última oferta feita.
- Monitoramento de deriva: se a distribuição das features muda além de um limite,
  chega alerta antes de o modelo apodrecer em silêncio.

## Resultado

Rodamos um teste A/B de dois trimestres: metade da base de alto risco recebia a
régua guiada pelo modelo, metade seguia no processo antigo.

| Grupo | Churn voluntário | Custo de retenção por cliente salvo |
| --- | --- | --- |
| Controle (régua antiga) | 4,1% | R$ 310 |
| Tratamento (modelo) | 3,4% | R$ 104 |

A queda relativa de 18% no churn importou menos, internamente, do que o custo
por cliente salvo cair a um terço. Foi esse número que liberou orçamento para a
fase seguinte.

## O que eu faria diferente

- **Teria começado pelo painel, não pelo modelo.** O time de retenção levou seis
  semanas para confiar na lista. Se eu tivesse entregado primeiro a versão com a
  regra de negócio simples, a confiança teria sido construída em paralelo ao
  desenvolvimento do modelo, não depois.
- **Subestimei a definição de churn.** Passei duas semanas refazendo o rótulo
  porque "cancelamento" tinha três significados diferentes em três sistemas.
  Hoje eu travo essa definição com o negócio, por escrito, antes da primeira query.
- **Faltou medir o incômodo.** Medimos quem ficou. Não medimos quantos clientes
  satisfeitos receberam uma ligação desnecessária. É um custo real e invisível.
