---
title: 'Transmission shipping dashboard at Mercedes-Benz'
summary: 'A manual outbound-log spreadsheet became a dimensional Power BI model, with a parts-per-transmission ratio that exposes consumption shifts invisible in the monthly total.'
headline: 'The parts-per-transmission ratio shows what the monthly total hides'
areas: ['bi']
stack: ['Power BI', 'DAX', 'Power Query', 'Excel', 'Dimensional modeling']
role: 'Data modeling and dashboard build'
period: '2026'
context: 'Mercedes-Benz · transmission line'
impact:
  - value: '3'
    label: 'tables in the model, replacing a single spreadsheet'
  - value: '4'
    label: 'management metrics on one screen'
  - value: '192'
    label: 'outbound records consolidated'
confidential: true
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

### The ratio that shows what the total hides

Four measures carry the dashboard: **transmissions shipped**, **parts paid**,
**best month** and **parts per transmission**.

The first three are counts. The last one is the only genuinely analytical one.

Total parts goes up when production goes up — on its own it says nothing. Parts
**per transmission** normalizes by volume: if the ratio rises while production
does not, something changed in consumption, and now there is a question worth
asking. That is the difference between a number that informs and a number that
triggers an investigation.

## What I built

One page, six visuals, no scrolling:

- **Four cards** at the top with the period's numbers: transmissions shipped,
  parts paid, parts per transmission and best month.
- **A matrix** crossing period with transmissions and parts, for whoever needs
  the exact figure to paste elsewhere.
- **A combo chart**, transmissions as columns and parts as a line, over the same
  time axis.

Pairing columns with a line is not an aesthetic choice: the two quantities are
of different magnitude, and plotting both as bars would make the smaller one
vanish at the larger one's scale. A secondary axis solves it, as long as it is
clear the scales differ.

The ordering is deliberate too. The card answers *how was the month*. The chart
answers *is it getting better or worse*. The matrix answers *give me the
number*. Three different questions, three formats — rather than one chart trying
to answer all three and answering none.

## Why there are no outcome numbers here

This case describes architecture and method, not the operation's production
volumes. Time saved, transmission counts and parts consumption are the client's
internal information, and a portfolio is not the place to expose it.

That is a choice, not a limitation: what gets evaluated in BI work is the
modeling, the decision about which metric should exist and the reasoning behind
each visual — and all of that is above. Anyone hiring data work needs to trust
that the consultant knows the difference between demonstrating competence and
leaking a client.

## What I would do differently

- **The source is still a manual spreadsheet.** The dashboard turned out well,
  but it reads from a place where anyone can type text into a date column. The
  next step is not a better visual: it is validating the input — dropdowns on
  the destination and item fields, a format lock on the date.
- **I did not measure the quality of the data entry.** A simple card showing
  "records with an empty field this period" would have revealed whether the base
  is improving or degrading. A dashboard that does not measure its own source
  trusts it blindly — and blind trust in manual data is only a matter of time.
