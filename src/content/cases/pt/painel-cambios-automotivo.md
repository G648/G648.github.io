---
title: 'Painel de expedição de câmbios na Mercedes-Benz'
summary: 'Uma planilha manual de registro de saída virou modelo dimensional em Power BI, com uma razão de peças por câmbio que expõe variação de consumo invisível no total mensal.'
headline: 'A razão peças por câmbio mostra o que o total mensal esconde'
areas: ['bi']
stack: ['Power BI', 'DAX', 'Power Query', 'Excel', 'Modelagem dimensional']
role: 'Modelagem de dados e construção do painel'
period: '2026'
context: 'Mercedes-Benz · linha de câmbios'
impact:
  - value: '3'
    label: 'tabelas no modelo, no lugar de uma planilha única'
  - value: '4'
    label: 'indicadores de gestão em tela única'
  - value: '192'
    label: 'registros de saída consolidados'
confidential: true
featured: true
order: 2
draft: false
published: 2026-10-28
---

## Contexto

A linha de câmbios registrava toda saída de peça numa planilha compartilhada:
data, destino, item, número de produção, quantidade, tempo de máquina e
responsável. Onze colunas, preenchidas à mão por mais de uma pessoa ao longo de
anos.

A planilha funcionava como **registro**. Não funcionava como **resposta**: para
saber quantos câmbios saíram no mês, alguém precisava filtrar, somar e copiar o
número para outro lugar. Toda vez.

## O problema

Dado operacional preenchido à mão envelhece mal. Nesta planilha havia duas
marcas disso, e as duas são comuns o bastante para serem quase um diagnóstico:

- **Uma coluna sem nome**, com apenas um espaço em branco no cabeçalho,
  carregada adiante por anos porque ninguém sabia se podia apagar.
- **Uma coluna `Data2` ao lado de `Data`** — o sintoma clássico de alguém que
  precisou de outro formato e criou uma coluna nova em vez de corrigir a
  existente.

Nenhuma das duas quebra a planilha. As duas quebram um painel. Somar isso sem
tratar antes significa levar o problema para dentro do modelo e descobrir o erro
quando o número já está na tela de alguém.

## Abordagem

### Separar registro de análise

A planilha continuou sendo o registro, preenchida como sempre — mudar o hábito
de quem opera é o caminho mais rápido para o projeto não ser adotado. O Power BI
passou a ler dela com uma camada de tratamento no meio: limpeza das colunas
órfãs, tipagem das datas e padronização antes de qualquer visual.

A regra que segui foi uma só: **nenhuma correção manual no destino**. Se o dado
entra errado, o conserto vai no tratamento, não no clique. Caso contrário o
painel só está certo enquanto alguém lembrar de ajustar — e essa pessoa um dia
sai de férias.

### Três tabelas, não uma

A origem é uma tabela só. O modelo não copiou esse formato:

| Tabela | Papel |
| --- | --- |
| `RelatorioProducao` | Fato — uma linha por registro de saída |
| `Calendario` | Dimensão de data própria, com rótulo de período |
| `Medidas` | Tabela sem dados, só para organizar o DAX |

A `Calendario` existe porque a data automática do Power BI não sustenta análise
de período: ela cria uma hierarquia oculta para cada coluna de data, não aceita
rótulo próprio e não conhece o calendário da fábrica. Com dimensão própria, o
eixo de tempo passa a ser um só, e qualquer medida nova nasce já comparável às
antigas.

A tabela `Medidas` não guarda dado — é só o lugar onde o DAX mora. Num modelo de
quatro medidas parece exagero. Na trigésima, é a diferença entre achar e
procurar.

### A razão que mostra o que o total esconde

Quatro medidas sustentam o painel: **câmbios enviados**, **peças pagas**,
**melhor mês** e **peças por câmbio**.

As três primeiras são contagem. A última é a única analítica de verdade.

Total de peças sobe quando a produção sobe — isoladamente não diz nada. Peças
**por câmbio** normaliza pelo volume: se a razão sobe sem a produção subir,
alguma coisa mudou no consumo, e aí existe pergunta a fazer. É a diferença entre
um número que informa e um número que provoca investigação.

## O que eu construí

Uma página, seis visuais, sem rolagem:

- **Quatro cartões** no topo com os números do período: câmbios enviados, peças
  pagas, peças por câmbio e melhor mês.
- **Uma matriz** cruzando período com câmbios e peças, para quem precisa do
  número exato para colar em outro lugar.
- **Um gráfico combinado**, câmbios em coluna e peças em linha, sobre o mesmo
  eixo de tempo.

A escolha de coluna com linha não é estética: as duas grandezas são de ordem
diferente, e colocar ambas como barras faria a menor desaparecer na escala da
maior. Eixo secundário resolve, desde que fique claro que são escalas distintas.

A ordem dos elementos também é deliberada. O cartão responde *como foi o mês*. O
gráfico responde *está melhorando ou piorando*. A matriz responde *me dá o
número*. Três perguntas diferentes, três formatos — em vez de um gráfico tentando
responder as três e não respondendo nenhuma.

## Por que não há números de resultado aqui

Este caso descreve arquitetura e método, não os volumes de produção da operação.
Ganho de tempo, quantidade de câmbios e consumo de peças são informação interna
do cliente, e portfólio não é lugar de expor isso.

É uma escolha, não uma limitação: o que se avalia num trabalho de BI é a
modelagem, a decisão de qual métrica existe e o porquê de cada visual — e isso
está tudo acima. Quem contrata análise de dados precisa confiar que o consultor
sabe a diferença entre mostrar competência e vazar o cliente.

## O que eu faria diferente

- **A origem continua sendo uma planilha manual.** O painel ficou bom, mas lê de
  um lugar onde qualquer pessoa pode digitar um texto numa coluna de data. O
  próximo passo não é melhorar o visual: é validar a entrada — lista suspensa
  nos campos de destino e item, trava de formato na data.
- **Não medi a qualidade do preenchimento.** Um cartão simples com "registros
  com campo vazio no período" teria mostrado se a base está melhorando ou
  piorando. Painel que não mede a própria origem confia cegamente nela — e
  confiança cega em dado manual é só uma questão de tempo.
