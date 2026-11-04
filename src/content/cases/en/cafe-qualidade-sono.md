---
title: 'Coffee and sleep quality: the accuracy one variable explained'
summary: 'Exploratory analysis and a predictive model over 10,000 records of coffee consumption and sleep — with two variables dropped for leakage before the number got too pretty.'
headline: '97% accuracy, 80% of which came from a single variable'
areas: ['ds', 'bi']
stack: ['Python', 'pandas', 'scikit-learn', 'Matplotlib', 'Jupyter', 'joblib']
role: 'Analysis and modeling, from raw data to saved model'
period: '2026 · individual project'
context: 'Alura Data Science course project · synthetic base of 10,000 records and 16 columns'
impact:
  - value: '97%'
    label: 'test set accuracy (logistic regression)'
  - value: '56%'
    label: 'comparison floor: the same model without the dominant variable'
  - value: '2'
    label: 'variables removed for data leakage'
repo: 'https://github.com/G648/projeto-cafe-qualidade-sono'
confidential: false
featured: true
order: 1
draft: false
published: 2026-10-12
---

## Context

A project from Alura's Data Science course, with a fictional company —
Health&Life Analytics — and a synthetic base of 10,000 records across 16 columns.
I say so in the first line on purpose: the data is not from a real client, and
treating it as if it were is the kind of thing an interviewer uncovers in two
questions.

What is real here is the process. The business question was how **coffee
consumption influences sleep quality**, and whether that quality can be predicted
from a person's habits.

## The problem

The obvious path would be to throw all 16 columns at a classifier, report the
accuracy and call it done. That is roughly what happened on the first attempt —
and the number came back too high to be true.

High accuracy on synthetic data is the classic setup where the model learned
nothing: it simply found a column that already contained the answer.

## Approach

### 1. Understand before modeling

Exploratory analysis came first: dimensions, types, nulls, duplicates,
descriptive statistics, histograms, boxplots and correlations. Then the cuts by
gender, age and stress level.

This was not course busywork. Those cuts are what revealed which variables moved
together — and therefore which would cause trouble in the model.

### 2. Hunt the leakage

Two variables were **removed**: `Stress_Level` and `Health_Issues`. Both are
derived from sleep hours. Keeping them means teaching the model the answer
through the back door: it scores well on the test set and fails in production,
where those columns do not yet exist at prediction time.

### 3. Measure against an honest floor

With every variable in, logistic regression reaches **97.0% on the test set**.
The number looks excellent in isolation. Two facts it hides:

- `Sleep_Hours` holds **roughly 80% of the model's importance**.
- Without it, accuracy collapses to **56%** — exactly what you get by always
  guessing the most common class.

In other words: the model is largely a translator from hours of sleep to a sleep
quality label. Useful? Possibly. Clever? Not in the way 97% suggests.

### 4. Compare, do not root for a result

| Model | Train accuracy | Test accuracy |
| --- | --- | --- |
| **Logistic regression** | 97.5% | **97.0%** |
| Random Forest | 100% | 96.8% |

Random Forest scored 100% on training and less than the regression on test —
textbook overfitting. I chose the simpler model, which generalized better and is
still explainable column by column.

## What I built

- A notebook with the three deliverables chained together: exploration,
  visualization with business insights, and modeling.
- The cleaned and encoded base saved separately from the raw one, so the modeling
  step is reproducible without rerunning the cleaning.
- The final model serialized to `.pkl` with `joblib`, plus the snippet that loads
  and applies it — so someone can use it without opening the notebook.
- A `requirements.txt` with pinned versions, because a notebook that does not run
  on someone else's machine does not count as delivered.

## Result

The analysis findings, all on the synthetic base:

- People consuming **more than 400 mg of caffeine per day** sleep on average
  **27 minutes less** (6.24 h against 6.69 h).
- Sleep classified as poor is **2.3× more frequent** among those drinking more
  than 3 cups a day (13% against 5.6%).
- **High stress** corresponds to **2.8 h less sleep** than low stress — a far
  larger effect than coffee's.
- Stressed people consume **26% more coffee**, across every age band.
- **Gender and age barely move** sleep at all: ~6.6 h in every group.

The finding I consider most interesting is the third together with the fourth:
stress weighs more on sleep than coffee does **and** drives coffee consumption
up. That is the textbook shape of a confounder — anyone looking only at the
coffee-sleep correlation credits coffee with an effect that largely belongs to
stress.

## What I would do differently

- **I would start with the baseline.** I only computed the 56% majority-class
  floor after the model was finished. Starting there would have saved me the
  enthusiasm about the 97%.
- **I would test the model without `Sleep_Hours` from the start.** The useful
  business question is not "what is the sleep quality of someone who sleeps five
  hours" — that is close to tautological. It is predicting sleep quality **from
  habits**, and that is a different model: harder, and more honest.
- **Synthetic data hides the dirty work.** There were no meaningful nulls and no
  registration inconsistencies, which is where half the time goes on real data.
  I am clear that this project demonstrates reasoning, not resilience against
  messy data.
