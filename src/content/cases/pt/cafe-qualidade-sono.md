---
title: 'Café e qualidade do sono: a acurácia que uma variável só explicava'
summary: 'Análise exploratória e modelo preditivo sobre 10 mil registros de consumo de café e sono — com duas variáveis descartadas por vazamento antes de o número ficar bonito demais.'
headline: 'Modelo com 97% de acurácia, dos quais 80% vinham de uma única variável'
areas: ['ds', 'bi']
stack: ['Python', 'pandas', 'scikit-learn', 'Matplotlib', 'Jupyter', 'joblib']
role: 'Análise e modelagem, do dado bruto ao modelo salvo'
period: '2026 · projeto individual'
context: 'Projeto do curso de Ciência de Dados da Alura · base sintética de 10.000 registros e 16 colunas'
impact:
  - value: '97%'
    label: 'acurácia no conjunto de teste (regressão logística)'
  - value: '56%'
    label: 'piso de comparação: o mesmo modelo sem a variável dominante'
  - value: '2'
    label: 'variáveis removidas por vazamento de dados'
repo: 'https://github.com/G648/projeto-cafe-qualidade-sono'
confidential: false
featured: true
order: 1
draft: false
published: 2026-10-12
---

## Contexto

Projeto do curso de Ciência de Dados da Alura, com uma empresa fictícia —
Health&Life Analytics — e uma base sintética de 10.000 registros com 16 colunas.
Digo isso logo na primeira linha de propósito: o dado não é de cliente real, e
tratar isso como se fosse seria o tipo de coisa que um entrevistador descobre em
duas perguntas.

O que é real aqui é o processo: a pergunta de negócio era saber **como o consumo
de café influencia a qualidade do sono** e se dá para prever essa qualidade a
partir dos hábitos de cada pessoa.

## O problema

O caminho óbvio seria jogar as 16 colunas num classificador, reportar a acurácia
e encerrar. Foi mais ou menos o que aconteceu na primeira tentativa — e o número
veio alto demais para ser verdade.

Acurácia alta em cima de dado sintético é o cenário clássico onde o modelo não
aprendeu nada: ele só encontrou uma coluna que já continha a resposta.

## Abordagem

### 1. Entender antes de modelar

A análise exploratória veio primeiro: dimensões, tipos, nulos, duplicados,
estatísticas descritivas, histogramas, boxplots e correlações. Depois, os cortes
por gênero, idade e nível de estresse.

Isso não foi burocracia de curso. Foram esses cortes que mostraram quais
variáveis andavam juntas — e, portanto, quais iam causar problema no modelo.

### 2. Caçar o vazamento

Duas variáveis foram **removidas**: `Stress_Level` e `Health_Issues`. Ambas são
derivadas das horas de sono. Mantê-las é ensinar ao modelo a resposta pela porta
dos fundos: ele acerta no teste e erra em produção, onde essas colunas ainda não
existem no momento da previsão.

### 3. Medir contra um piso honesto

Com todas as variáveis, a regressão logística chega a **97,0% no teste**. O
número parece ótimo isolado. Dois fatos que ele esconde:

- `Sleep_Hours` concentra **cerca de 80% da importância** do modelo.
- Sem ela, a acurácia desaba para **56%** — exatamente o que se obtém chutando
  sempre a classe mais comum.

Ou seja: o modelo é, em larga medida, um tradutor de horas de sono para rótulo
de qualidade do sono. Útil? Pode ser. Inteligente? Não como o 97% sugere.

### 4. Comparar, não torcer

| Modelo | Acurácia treino | Acurácia teste |
| --- | --- | --- |
| **Regressão logística** | 97,5% | **97,0%** |
| Random Forest | 100% | 96,8% |

O Random Forest acertou 100% no treino e menos que a regressão no teste —
sobreajuste de manual. Escolhi o modelo mais simples, que generalizou melhor e
ainda é explicável coluna a coluna.

## O que eu construí

- Notebook com as três entregas encadeadas: exploração, visualização com insights
  de negócio, e modelagem.
- Base tratada e codificada salva separadamente da bruta, para o passo de
  modelagem ser reprodutível sem reexecutar a limpeza.
- Modelo final serializado em `.pkl` com `joblib`, mais o trecho de código que
  carrega e aplica o modelo — para alguém usar sem abrir o notebook.
- `requirements.txt` com as versões, porque notebook que não roda na máquina do
  outro não conta como entrega.

## Resultado

As descobertas da análise, todas sobre a base sintética:

- Quem consome **mais de 400 mg de cafeína/dia** dorme em média **27 minutos a
  menos** (6,24 h contra 6,69 h).
- Sono classificado como ruim é **2,3× mais frequente** entre quem toma mais de
  3 xícaras por dia (13% contra 5,6%).
- **Estresse alto** corresponde a **2,8 h a menos de sono** que estresse baixo —
  efeito muito maior que o do café.
- Pessoas estressadas consomem **26% mais café**, em todas as faixas etárias.
- **Gênero e idade praticamente não alteram** o sono: ~6,6 h em todos os grupos.

O achado que eu acho mais interessante é o terceiro junto com o quarto: o
estresse pesa mais no sono do que o café **e** puxa o consumo de café para cima.
É o desenho clássico de uma variável de confusão — quem olha só a correlação
café × sono atribui ao café um efeito que é, em boa parte, do estresse.

## O que eu faria diferente

- **Começaria pelo baseline.** Só fui calcular os 56% da classe majoritária
  depois de ter o modelo pronto. Se tivesse começado por ali, teria economizado
  o entusiasmo com o 97%.
- **Testaria o modelo sem `Sleep_Hours` desde o início.** A pergunta útil para o
  negócio não é "qual a qualidade do sono de quem dorme 5 horas" — isso é quase
  tautológico. É prever a qualidade do sono **a partir dos hábitos**, e esse
  modelo é outro, mais difícil e mais honesto.
- **Base sintética esconde o trabalho sujo.** Não havia nulos relevantes nem
  inconsistência de cadastro, que é onde vai metade do tempo num dado real.
  Tenho clareza de que esse projeto demonstra raciocínio, não resistência a dado
  bagunçado.
