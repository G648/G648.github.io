---
title: 'Painel de expedição de câmbios na Mercedes-Benz'
summary: 'Uma planilha manual de registro de saída virou modelo dimensional em Power BI, com uma razão de peças por câmbio que expõe variação de consumo invisível no total mensal.'
headline: 'A média de 11 peças por câmbio esconde meses de 2,2 e de 29,2'
areas: ['bi']
stack: ['Power BI', 'DAX', 'Power Query', 'Excel', 'Modelagem dimensional']
role: 'Modelagem de dados e construção do painel'
period: '2026'
context: 'Mercedes-Benz · linha de câmbios'
impact:
  - value: '113'
    label: 'câmbios enviados no período'
  - value: '1.242'
    label: 'peças pagas no mesmo período'
  - value: '13x'
    label: 'entre o mês de menor e o de maior razão peças/câmbio'
dashboard:
  src: '/paineis/painel-cambios.png'
  alt: 'Painel em Power BI com quatro cartões de indicador, gráfico combinado de câmbios e peças por mês, e matriz de quantidades mensais'
  caption: 'O painel entregue. Códigos de peça, destinos e responsáveis não aparecem na visão publicada.'
  ratio: '1291 / 723'
confidential: false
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

## O que eu construí

Uma página, seis visuais, sem rolagem:

- **Quatro cartões** no topo com os números do período: câmbios enviados, peças
  pagas, peças por câmbio e melhor mês.
- **Uma matriz** cruzando período com câmbios e peças, para quem precisa do
  número exato para colar em outro lugar.
- **Um gráfico combinado**, câmbios em coluna e peças em linha, sobre o mesmo
  eixo de tempo.

A escolha de coluna com linha não é estética: as duas grandezas são de ordem
diferente — câmbios vivem na casa das dezenas, peças na das centenas. Como
barras lado a lado, a série menor desapareceria na escala da maior. Eixo
secundário resolve, desde que fique claro que são escalas distintas.

A ordem dos elementos também é deliberada. O cartão responde *como foi o mês*. O
gráfico responde *está melhorando ou piorando*. A matriz responde *me dá o
número*. Três perguntas diferentes, três formatos — em vez de um gráfico tentando
responder as três e não respondendo nenhuma.

## Resultado

No período medido: **113 câmbios enviados** e **1.242 peças pagas**, a uma média
de **10,99 peças por câmbio**.

A média é o número menos interessante dos três. O que a razão mostra, mês a mês,
é outra coisa:

| Mês | Câmbios | Peças | Peças por câmbio |
| --- | --- | --- | --- |
| Maio | 16 | 111 | 6,9 |
| **Junho** | 13 | 29 | **2,2** |
| Julho | 20 | 400 | 20,0 |
| **Agosto** | 9 | 263 | **29,2** |

Junho e agosto estão a **treze vezes de distância** um do outro na mesma métrica.
Junho teve volume alto de câmbios e consumo de peças quase nulo; agosto teve o
menor volume de câmbios do período e o segundo maior consumo de peças.

Olhando só o total mensal de peças, nada disso aparece como anomalia — 29 e 263
são apenas números diferentes numa série que sobe e desce. É a razão que os
transforma em pergunta: *o que aconteceu entre junho e agosto para o consumo por
câmbio variar nessa ordem de grandeza?*

Não respondo isso aqui, porque a resposta é operacional e depende de quem conhece
a linha. O ponto do painel é que a pergunta agora existe, aparece sozinha e tem
um lugar fixo onde ser olhada todo mês.

É também por isso que julho aparece como melhor mês: 20 câmbios **e** 400 peças
no mesmo período. O cartão de "melhor mês" só é honesto porque existe uma
métrica normalizada ao lado dele — senão "melhor" viraria sinônimo de "maior",
que não é a mesma coisa.

## Sobre os dados mostrados

A visão publicada traz volumes agregados por mês. Os códigos de peça, números de
produção, destinos e nomes dos responsáveis existem no modelo, mas não aparecem
aqui — não acrescentam nada à avaliação do trabalho e são informação interna.

Quem contrata análise de dados precisa confiar que o consultor sabe a diferença
entre mostrar competência e expor o cliente. Essa linha é parte do serviço.

## O que eu faria diferente

- **A origem continua sendo uma planilha manual.** O painel ficou bom, mas lê de
  um lugar onde qualquer pessoa pode digitar um texto numa coluna de data. O
  próximo passo não é melhorar o visual: é validar a entrada — lista suspensa
  nos campos de destino e item, trava de formato na data.
- **Não medi a qualidade do preenchimento.** Um cartão simples com "registros
  com campo vazio no período" teria mostrado se a base está melhorando ou
  piorando. Painel que não mede a própria origem confia cegamente nela — e
  confiança cega em dado manual é só uma questão de tempo.
- **A variação de junho a agosto merecia um alerta, não um gráfico.** Hoje ela
  está visível para quem olha. Deveria chegar sozinha a quem precisa agir: uma
  regra simples de desvio sobre a razão já dispararia aviso nos dois meses.
