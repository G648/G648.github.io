---
title: '[EXAMPLE] Data platform for multichannel retail'
summary: 'Replaced 40 spreadsheets and a reporting database with a versioned, tested analytics layer refreshed hourly.'
headline: 'Month-end close went from 9 days to 4 hours'
areas: ['engineering', 'bi']
stack: ['dbt', 'Airflow', 'Snowflake', 'Python', 'Docker', 'Metabase']
role: 'Data engineer (tech lead)'
period: '2023 — 2024 · 8 months'
context: 'Retail, 120 stores + e-commerce'
impact:
  - value: '9d → 4h'
    label: 'month-end close time'
  - value: '94%'
    label: 'test coverage on critical models'
  - value: '-62%'
    label: 'storage cost after remodeling'
confidential: true
featured: true
order: 2
draft: true
published: 2024-04-15
---

## Context

Every department had its own "truth". Finance's revenue never matched Sales',
and both disagreed with e-commerce. The BI team spent the first week of every
month reconciling numbers instead of analyzing them.

The root cause was not technical, it was governance: **there was no single place
where the definition of "a sale" was written down once.**

## The problem

Three source systems (ERP, in-store POS, e-commerce platform), each with its own
grain, time zone and returns policy. The spreadsheets gluing them together were
maintained by four different people, none of whom knew what the others counted
as a cancellation.

## Approach

Layered modeling, no shortcuts:

- **`staging`** — one model per source table. Renames, types and cleans only.
  No business logic here. None.
- **`intermediate`** — where the three sources become one concept. This is where
  the definition of net sales lives, and it exists in **one** file.
- **`marts`** — tables per business domain (sales, inventory, customers), modeled
  for the question the user asks, not for the shape of the source.

### What actually unblocked it

Before writing the first model, I spent two weeks interviewing the four people
who maintained the spreadsheets, documenting every divergence. The output was a
document listing 11 conflicting definitions, taken into a meeting with the three
directors. They decided. **I merely implemented the decision.**

That document mattered more to the project than any line of dbt.

## What I built

- 80 dbt models with uniqueness, referential integrity and value-range tests on
  critical layers. GitHub CI running `dbt build` on every PR.
- Airflow DAGs with hourly incremental ingestion, idempotent — rerun the same
  window and you get the same result.
- Remodeled the large tables with date partitioning and store clustering. That is
  what cut 62% of storage and query cost.
- Slack alerts with context: which model failed, which test, the last good run,
  and who owns that domain.
- `dbt docs` published internally, with a description on every mart column.

## Result

Month-end close went from nine days of manual reconciliation to four hours of
validation. The more durable gain, though, was different: board meetings stopped
debating whether the number was right and started debating what to do about it.

## What I would do differently

- **I would have shipped one mart first, not the whole layer.** It took three
  months to get the first new dashboard live. That was too long with nothing
  visible to leadership — I nearly lost sponsorship halfway through.
- **Volume tests from day one.** I found out late that one source simply stopped
  sending data on weekends, with no error at all. A minimum-row-count test would
  have caught that in weeks, not months.
- **Column documentation is product work, not engineering work.** I wrote all 300
  descriptions myself. I should have made each department write their own.
