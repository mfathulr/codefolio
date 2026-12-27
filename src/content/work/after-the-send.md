---
title: "After the Send"
summary: "Marketing experimentation and incrementality analytics study on 64,000 randomized retail customers, pairing a DuckDB SQL and Python causal inference pipeline with a live interactive Commercial Impact & ROI Simulator."
categories:
  - "Data Science"
  - "Data Analytics & BI"
  - "Web & Applications"
projectType: "research"
featured: false
status: "published"
draft: false
date: 2026-12-27
cover: "../../assets/work/after-the-send.png"
coverAlt: "After the Send web readout showing the Commercial Impact and Break-Even Simulator with Mens and Womens projected net profit, incremental spend KPIs, assumption sliders, and profit bridge chart"
coverPosition: "center top"
role: "Data Scientist, Analytics Engineer & Full-Stack Builder"
stack:
  - "Python"
  - "DuckDB"
  - "SQL"
  - "SciPy"
  - "Statsmodels"
  - "Pandera"
  - "scikit-uplift"
  - "React 19"
  - "ECharts"
  - "Cloudflare Pages"
demoUrl: "https://after-the-send.pages.dev/"
repoUrl: "https://github.com/mfathulr/after-the-send"
confidentialityNote: "Independent experimentation case study built on the public MineThatData Hillstrom Email Analytics Challenge dataset (2008, n = 64,000). Cost, contribution margin, profit, and ROI outputs are scenario-based assumptions rather than observed financial actuals."
---

## Context & Problem

A campaign that generates revenue does not automatically generate incremental revenue.

**After the Send** evaluates the causal and commercial impact of promotional email campaigns using the MineThatData Hillstrom Email Analytics Challenge dataset (64,000 randomized retail customers split across Mens E-Mail, Womens E-Mail, and a No E-Mail control arm over a 14-day observation window).

Rather than stopping at top-line conversion rates, the study verifies randomization integrity, estimates Intention-to-Treat (ITT) lift with multiple-testing corrections, explores segment-level heterogeneity, and translates observed spend lift into break-even economics.

## Role & Constraints

I built the end-to-end experimentation workflow, including modular DuckDB SQL layers, a Python statistical package, step-by-step analytical notebooks, a 10-slide executive presentation deck (`python-pptx`), and an interactive web readout, under strict methodological gates:

- **Trustworthiness gate first**: Validated zero missing values, zero business-rule violations, balanced 1:1:1 randomization (`SRM chi2 = 0.2025`, `p = 0.9037`), and pre-treatment covariate balance (`max |SMD| = 0.0137 < 0.10`).
- **Explicit separation of observed data vs. assumptions**: Dataset outcomes (visits, conversions, 14-day spend) are kept strictly separate from configurable financial scenario inputs (delivery cost per email, contribution margin, audience scale).
- **Multi-method inference**: Confirmed parametric results (Welch's t-test, two-proportion z-tests) with bootstrap confidence intervals, randomization/permutation tests, and Holm-Bonferroni correction.

## Approach & Architecture

- **Analytical Warehouse & Python Package (`sql/`, `src/after_the_send/`)**: Local-first DuckDB pipeline (`raw -> staging -> intermediate -> marts`), Pandera data quality checks, `scipy`/`statsmodels` inference modules, exploratory uplift modeling (`scikit-uplift`), and automated `pytest` coverage.
- **Interactive Readout & ROI Simulator (`dashboards/web/`)**: Built with React 19, Vite 6, Tailwind CSS v4, and Apache ECharts across three views (Commercial Impact Simulator, Segment Response, and Statistical Summary), with Conservative, Base Case, and Optimistic presets, assumption sliders, and dark/light theme support. Live at [after-the-send.pages.dev](https://after-the-send.pages.dev/).

## Evidence & Results

- **Incremental spend (primary ITT metric)**: Both **Mens E-Mail** (`+$0.7698` spend/customer, `+117.9%`, Holm-adjusted `p = 2.33e-07`) and **Womens E-Mail** (`+$0.4244` spend/customer, `+65.0%`, Holm-adjusted `p = 0.0011`) generated statistically significant lift over the `$0.6528` control baseline.
- **Campaign comparison**: Mens E-Mail outperformed Womens E-Mail across every funnel stage: `+3.14 pp` visit rate (`p = 3.80e-18`), `+0.37 pp` conversion rate (`p = 0.0002`), and `+$0.3454` spend/customer (`p = 0.0305`).
- **Mechanism**: Spend lift was driven primarily by higher purchase conversion (`+118.8%` Mens, `+54.3%` Womens) rather than larger average order values among buyers (~`$114`–`$122`).
- **Scenario economics (100,000-customer base case, `$0.01`/email, `35%` margin)**: Projected net profit of `+$25,944` (`ROI 2,594%`, break-even cost `$0.269`/email) for Mens E-Mail and `+$13,854` (`ROI 1,385%`, break-even cost `$0.149`/email) for Womens E-Mail.

## Limitations & Lessons

- **Scenario-only financials**: Delivery costs, COGS, and discount depth are not present in the dataset; profit and ROI figures require replacement with finance actuals before budget sign-off.
- **14-day window & missing guardrails**: The dataset does not capture pull-forward demand beyond two weeks, long-term retention, unsubscribe rates, or spam complaints.
- **Exploratory HTE & uplift**: Because over 98% of customers have `$0` spend, subgroup lift estimates carry wide confidence intervals and should be validated in a dedicated follow-up experiment with a persistent `5%–10%` holdout.
