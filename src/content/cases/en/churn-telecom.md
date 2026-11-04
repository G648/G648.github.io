---
title: '[EXAMPLE] Churn prediction in telecom'
summary: 'A churn model wired into a retention playbook, ranking customers by value at risk instead of raw probability.'
headline: 'Voluntary churn down 18% in two quarters'
areas: ['ds', 'bi']
stack: ['Python', 'scikit-learn', 'XGBoost', 'BigQuery', 'dbt', 'Looker Studio']
role: 'Senior data analyst (end to end)'
period: '2024 · 5 months'
context: 'B2C telecom, ~400k subscribers'
impact:
  - value: '-18%'
    label: 'voluntary churn in the treated base'
  - value: 'R$ 1.2M'
    label: 'recurring revenue preserved per year'
  - value: '3x'
    label: 'return on campaign cost'
repo: 'https://github.com/seu-usuario/exemplo-churn'
confidential: true
featured: true
order: 1
draft: true
published: 2024-09-20
---

## Context

The company was losing subscribers at a rate the commercial team only discovered
at month-end close. A churn report existed, but it was **retrospective**: it said
how many customers had left, never which ones were leaving.

The retention playbook was a flat discount fired at anyone who called to cancel.
Expensive, reactive and indiscriminate.

## The problem

The question I was handed was "can we predict churn?". The right question was a
different one: **who is worth spending retention budget on?**

That reframing changes the whole design:

- A model with 90% accuracy is useless if the customers it gets right are worth $6/month.
- A mediocre model is excellent if it correctly ranks high-value customers.
- The number that matters is not AUC, it is **value at risk recovered per dollar spent**.

## Approach

I started with a dumb, honest baseline: a simple business rule — two overdue
invoices plus a drop in usage. It already caught part of the cases. Any model
would have to beat it to justify existing.

Then three iterations:

1. **Observation window.** The label was defined as voluntary cancellation within
   the next 60 days. Sixty because that was the minimum time the retention team
   needed to act — predicting seven days out is operationally worthless.
2. **Behavioral features, not demographic ones.** Data usage variation, support
   calls, plan changes, payment delays. Registration data (age, city) went in but
   weighed little — and I dropped anything that smelled like an income proxy, to
   avoid building a discriminatory playbook.
3. **Data leakage.** The first version scored AUC 0.94 and I got suspicious. It
   was using `contact_reason`, filled in by the agent *during* the cancellation
   call. Removed, AUC dropped to 0.81 — and became real.

### Model

XGBoost beat logistic regression by a small margin (AUC 0.81 vs 0.78), but the
deciding factor was something else: calibration. I used `CalibratedClassifierCV`
because the output had to be a **usable probability**, not an arbitrary score.
The playbook multiplies probability by the customer's monthly revenue to get
value at risk — that only works if the probability is honest.

## What I built

- A `dbt` pipeline assembling the feature table, one row per customer per day,
  with uniqueness and null tests at every layer.
- Daily training and scoring, orchestrated, writing to a table the CRM reads each
  morning.
- A dashboard for the retention team answering exactly one question:
  *who do I call today?* — a list ranked by value at risk, with the main driver
  for each case and the history of the last offer made.
- Drift monitoring: if the feature distribution shifts past a threshold, an alert
  fires before the model rots in silence.

## Result

We ran a two-quarter A/B test: half the high-risk base got the model-guided
playbook, half stayed on the old process.

| Group | Voluntary churn | Retention cost per saved customer |
| --- | --- | --- |
| Control (old playbook) | 4.1% | R$ 310 |
| Treatment (model) | 3.4% | R$ 104 |

Internally, the relative 18% drop in churn mattered less than cost per saved
customer falling to a third. That was the number that unlocked budget for the
next phase.

## What I would do differently

- **I would have started with the dashboard, not the model.** It took the
  retention team six weeks to trust the list. Had I shipped the simple
  business-rule version first, trust would have been built in parallel with model
  development instead of after it.
- **I underestimated the churn definition.** I spent two weeks redoing the label
  because "cancellation" meant three different things in three systems. Today I
  lock that definition down with the business, in writing, before the first query.
- **We never measured the annoyance.** We measured who stayed. We did not measure
  how many happy customers got an unnecessary phone call. That is a real and
  invisible cost.
