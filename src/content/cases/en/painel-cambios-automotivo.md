---
title: 'Transmission shipping dashboard at Mercedes-Benz'
summary: 'A manual outbound-log spreadsheet became a dimensional Power BI model, with a parts-per-transmission ratio that exposes consumption shifts invisible in the monthly total.'
headline: 'An average of 11 parts per transmission hides months of 2.2 and 29.2'
areas: ['bi']
stack: ['Power BI', 'DAX', 'Power Query', 'Excel', 'Dimensional modeling']
role: 'Data modeling and dashboard build'
period: '2026'
context: 'Mercedes-Benz · transmission line'
impact:
  - value: '113'
    label: 'transmissions shipped in the period'
  - value: '1,242'
    label: 'parts paid in the same period'
  - value: '13x'
    label: 'between the lowest and highest monthly parts-per-transmission ratio'
dashboard:
  src: '/paineis/painel-cambios.png'
  alt: 'Power BI dashboard with four metric cards, a combo chart of transmissions and parts per month, and a matrix of monthly quantities'
  caption: 'The delivered dashboard. Part numbers, destinations and owner names do not appear in the published view.'
  ratio: '1291 / 723'
confidential: false
featured: true
order: 2
draft: false
published: 2026-10-28
---

## Context

The transmission line logged every outgoing part in a shared spreadsheet: date,
destination, item, production number, quantity, machine time and owner. Eleven
columns, filled in by hand by more than one person over several years.

The spreadsheet worked as a **record**. It did not work as an **answer**: to
know how many transmissions shipped in a month, someone had to filter, sum and
copy the number somewhere else. Every time.

## The problem

Hand-filled operational data ages badly. This spreadsheet carried two marks of
that, and both are common enough to be almost diagnostic:

- **A column with no name**, just a blank space in the header, carried forward
  for years because nobody knew whether it was safe to delete.
- **A `Data2` column next to `Data`** — the classic symptom of someone who
  needed a different format and created a new column instead of fixing the
  existing one.

Neither breaks the spreadsheet. Both break a dashboard. Summing that without
cleaning it first means carrying the problem into the model and finding the
error once the number is already on someone's screen.

## Approach

### Separate the record from the analysis

The spreadsheet stayed as the record, filled in as always — changing the habits
of the people who operate the line is the fastest way to get a project rejected.
Power BI reads from it with a transformation layer in between: orphan columns
cleaned, dates typed, values standardized before any visual exists.

I followed one rule: **no manual fixes at the destination**. If data comes in
wrong, the fix goes into the transformation, not into a click. Otherwise the
dashboard is only correct while someone remembers to adjust it — and that person
eventually takes a holiday.

### Three tables, not one

The source is a single table. The model did not copy that shape:

| Table | Role |
| --- | --- |
| `RelatorioProducao` | Fact — one row per outbound record |
| `Calendario` | A dedicated date dimension, with its own period label |
| `Medidas` | A table with no data, purely to organize the DAX |

`Calendario` exists because Power BI's automatic date handling does not support
period analysis: it creates a hidden hierarchy for every date column, accepts no
custom label and knows nothing about the plant calendar. With a proper
dimension, there is a single time axis, and every new measure is born comparable
to the existing ones.

The `Medidas` table holds no data — it is just where the DAX lives. With four
measures it looks like overkill. At the thirtieth, it is the difference between
finding and searching.

## What I built

One page, six visuals, no scrolling:

- **Four cards** at the top with the period's numbers: transmissions shipped,
  parts paid, parts per transmission and best month.
- **A matrix** crossing period with transmissions and parts, for whoever needs
  the exact figure to paste elsewhere.
- **A combo chart**, transmissions as columns and parts as a line, over the same
  time axis.

Pairing columns with a line is not an aesthetic choice: the two quantities are
of different magnitude — transmissions live in the tens, parts in the hundreds.
As side-by-side bars, the smaller series would vanish at the larger one's scale.
A secondary axis solves it, as long as it is clear the scales differ.

The ordering is deliberate too. The card answers *how was the month*. The chart
answers *is it getting better or worse*. The matrix answers *give me the
number*. Three different questions, three formats — rather than one chart trying
to answer all three and answering none.

## Result

Over the measured period: **113 transmissions shipped** and **1,242 parts
paid**, at an average of **10.99 parts per transmission**.

The average is the least interesting of the three. What the ratio shows month by
month is something else:

| Month | Transmissions | Parts | Parts per transmission |
| --- | --- | --- | --- |
| May | 16 | 111 | 6.9 |
| **June** | 13 | 29 | **2.2** |
| July | 20 | 400 | 20.0 |
| **August** | 9 | 263 | **29.2** |

June and August sit **thirteen times apart** on the same metric. June had a high
volume of transmissions and almost no parts consumption; August had the lowest
transmission volume of the period and the second-highest parts consumption.

Looking only at the monthly parts total, none of this reads as an anomaly — 29
and 263 are just different numbers in a series that rises and falls. The ratio
is what turns them into a question: *what happened between June and August for
consumption per transmission to swing by that order of magnitude?*

I do not answer that here, because the answer is operational and belongs to
whoever knows the line. The point of the dashboard is that the question now
exists, surfaces on its own, and has a fixed place to be looked at every month.

It is also why July shows up as the best month: 20 transmissions **and** 400
parts in the same period. The "best month" card is only honest because there is
a normalized metric sitting next to it — otherwise "best" would just mean
"biggest", which is not the same thing.

## About the data shown

The published view carries monthly aggregates. Part numbers, production numbers,
destinations and owner names exist in the model but do not appear here — they
add nothing to an assessment of the work and are internal information.

Anyone hiring data work needs to trust that the consultant knows the difference
between demonstrating competence and exposing a client. That line is part of the
service.

## What I would do differently

- **The source is still a manual spreadsheet.** The dashboard turned out well,
  but it reads from a place where anyone can type text into a date column. The
  next step is not a better visual: it is validating the input — dropdowns on
  the destination and item fields, a format lock on the date.
- **I did not measure the quality of the data entry.** A simple card showing
  "records with an empty field this period" would have revealed whether the base
  is improving or degrading. A dashboard that does not measure its own source
  trusts it blindly — and blind trust in manual data is only a matter of time.
- **The June-to-August swing deserved an alert, not a chart.** Today it is
  visible to whoever looks. It should reach whoever needs to act on its own: a
  simple deviation rule on the ratio would have fired in both months.
