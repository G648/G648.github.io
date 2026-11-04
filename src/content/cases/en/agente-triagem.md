---
title: '[EXAMPLE] Support ticket triage agent'
summary: 'Automatic ticket classification and routing with an LLM, with continuous evaluation and a human escape hatch whenever confidence drops.'
headline: 'Time to first response down 71%'
areas: ['ai', 'ds']
stack: ['Python', 'Claude API', 'FastAPI', 'PostgreSQL', 'Docker', 'Streamlit']
role: 'Consultant (fixed-scope project)'
period: '2025 · 7 weeks'
context: 'B2B SaaS, ~3k tickets/month'
impact:
  - value: '-71%'
    label: 'time to first response'
  - value: '91%'
    label: 'routing accuracy (measured on a blind sample)'
  - value: 'R$ 0.04'
    label: 'cost per classified ticket'
confidential: true
order: 3
draft: true
published: 2025-06-10
---

## Context

Every ticket landed in a single queue, and a senior analyst spent the first hour
of each day manually distributing them to the billing, bug, how-to and
feature-request teams. Critical tickets waited behind trivial questions.

## The problem

Before proposing AI, I tested the obvious: a **keyword classifier**. It got 58%
of cases right. A classic text model (TF-IDF + logistic regression) trained on
history reached 74%, but failed badly on exactly the ambiguous tickets — which
were the expensive ones.

The bottleneck was not volume, it was **nuance**. "The report doesn't balance"
can be a bug, a how-to question or a customer configuration error, and the
difference is context. That is the case where an LLM genuinely wins — and I only
got there after proving the cheap alternatives did not.

## Approach

1. **Evaluation set first.** Before any prompt, I hand-labeled 400 tickets with
   two analysts, resolving disagreements in conversation. Without that set,
   "improving the prompt" is opinion.
2. **A prompt built on the client's taxonomy**, not a generic one. Each category
   came with two real boundary examples — what it is and what it is *not*.
3. **Structured, mandatory output**: category, urgency, target team, confidence
   and a one-line rationale. The rationale is not decoration: it is what makes an
   error auditable afterwards.
4. **An escape hatch.** Confidence below 0.7 is not routed — it goes to a human
   review queue. I preferred leaving 12% of tickets to a human over delivering
   100% with silent errors.

## What I built

- A FastAPI service with the classification pipeline, retry with graceful
  degradation and a daily cost ceiling.
- A log table with input, output, confidence, cost and latency for **every**
  call. That is what made week-over-week quality drift measurable.
- A Streamlit dashboard for the support lead: accuracy per category, review-queue
  volume and month-to-date cost.
- A weekly evaluation job running the labeled set against the current prompt
  version, with results versioned in the repository.

## Result

| Metric | Before | After |
| --- | --- | --- |
| Time to first response | 4h 20min | 1h 15min |
| Routing accuracy | 58% (keywords) | 91% |
| Senior analyst hours/day on triage | 1h | 10min (review queue only) |

## What I would do differently

- **I would have negotiated the taxonomy before building.** Two categories
  overlapped irreconcilably and no prompt was going to fix that. I spent a week
  trying before accepting the problem was one of definition.
- **Measure cost per category, not just in total.** I found out late that long
  bug tickets consumed 4x more tokens — and were 30% of volume.
- **LLM-as-judge evaluation is a dangerous shortcut.** I tested using an LLM to
  evaluate its own routing. It agreed with humans 88% of the time, which sounds
  good until you notice the 12% of disagreement was exactly the boundary cases
  that mattered.
