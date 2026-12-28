---
title: "Civic Watch"
summary: "End-to-end public service operations intelligence platform built on NYC 311 service requests and official SLAs, combining a local-first DuckDB warehouse, survival analysis, rolling-origin forecasting, and a live 5-page React dashboard."
categories:
  - "Data Analytics & BI"
  - "Data Science"
  - "Web & Applications"
projectType: "research"
featured: true
featuredOrder: 3
status: "published"
draft: false
cover: "../../assets/work/civic-watch.png"
coverAlt: "Civic Watch web dashboard showing the Executive overview with NYC 311 service request KPIs, cohort closure rate, active open backlog, closed SLA attainment, and daily inflow versus backlog chart"
coverPosition: "center top"
role: "Analytics Engineer, Data Scientist & Full-Stack Builder"
stack:
  - "DuckDB"
  - "Parquet"
  - "SQL"
  - "Python"
  - "statsmodels"
  - "React 18"
  - "TypeScript"
  - "Recharts"
  - "Leaflet"
  - "Cloudflare Pages"
demoUrl: "https://civic-watch.pages.dev/"
repoUrl: "https://github.com/mfathulr/civic-watch"
slidesEmbedUrl: "https://docs.google.com/presentation/d/e/2PACX-1vTHUyB31AT_QNbLX3yr7mdfQaouQwPJ9Fgi9wmEXJLHYHFqcEUgAS65NKOzm52ePq0eo_p1F3ObUSEE/pubembed?start=false&loop=false&delayms=60000"
slidesTitle: "Civic Watch presentation deck"
confidentialityNote: "Independent analytical simulation built on public NYC Open Data datasets (erm2-nwe9 and cs9t-e3x8). Not an official New York City government performance assessment, does not measure employee productivity, and does not equate demand volume forecasts with staffing headcount requirements."
---

## Context & Problem

Municipal service portals like NYC 311 generate high-volume, multi-agency operational queues where naive reporting easily misleads decision-makers. Relying on current ticket status obscures historical backlog dynamics, while computing median resolution times on closed tickets alone introduces downward right-censoring bias.

**Civic Watch** was built as a reproducible, local-first public service operations intelligence platform on **NYC 311 Service Requests** (`erm2-nwe9`) and **Official 311 Service Level Agreements** (`cs9t-e3x8`) to separate closed-cohort outcomes from active open backlogs and surface agency, SLA, geospatial, and forecast insights transparently.

## Role & Constraints

I designed and implemented the full pipeline, covering Socrata API ingestion, DuckDB star-schema modeling, statistical analysis, time-series backtesting, and the static web dashboard, under clear analytical and engineering constraints:

- **Reproducible local-first architecture**: Immutable year/month Parquet snapshots with SHA-256 checksums, `raw_meta.ingestion_runs` tracking, and deterministic `(created_date, unique_key)` keyset pagination with exponential backoff retries.
- **Historical backlog fidelity**: Reconstructs end-of-day open backlog using `created_timestamp <= t AND (closed_timestamp IS NULL OR closed_timestamp > t)` rather than relying on mutable current `status` flags.
- **Automated refresh pipeline**: Single-command full refresh (`scripts/refresh_all.py`) and weekly GitHub Actions workflow (`.github/workflows/refresh_dashboard.yml`) exporting curated JSON bundles for static hosting without a runtime database server.

## Approach & Architecture

The repository pairs a Python + DuckDB + SQL analytics warehouse with 9 executed Jupyter notebooks (`01_data_profiling.ipynb` through `09_forecasting.ipynb`) and a 5-page static web application deployed on Cloudflare Pages:

- **Data Warehouse & Marts (`sql/`, `scripts/`)**: Staging standardization, automated data quality checks, star schema modeling, and 1:1 mart reconciliation in DuckDB.
- **Statistical & Operational Modeling (`notebooks/`)**:
  - Vectorized **Kaplan-Meier survival analysis** (95% Greenwood CIs) with Bonferroni-adjusted Log-Rank tests to handle right-censored open tickets.
  - **Case-mix-adjusted agency benchmarking** via indirect Observed-to-Expected (O/E) standardization and HC3-robust log-linear OLS controlling for `problem_group`, `borough`, and `is_weekend`.
  - **Rolling-origin workload forecasting** with 4-fold expanding-window backtesting and 30/60/90-day 80%/95% prediction intervals.
- **Interactive Web Dashboard (`dashboards/web/`)**: Built with React 18, TypeScript, Vite 6, Tailwind CSS v4, Recharts, and Leaflet across five views (Executive overview, Agency performance, Backlog & SLA, Geographic intelligence, and Demand & planning), with dark/light mode and agency drill-downs. Live at [civic-watch.pages.dev](https://civic-watch.pages.dev/).

## Evidence & Results

- **Right-censoring bias quantified**: Kaplan-Meier estimation exposed substantial downward bias in naive closed-only medians, such as HPD `89.66h` naive vs `108.46h` KM median, and DOT `27.78h` naive vs `54.41h` KM median.
- **Forecasting accuracy**: Across 4-fold rolling-origin backtesting on 720 continuous days (`2025-01-03` to `2026-12-23`), Holt-Winters achieved **6.18% WAPE**, outperforming Seasonal Naive (`6.77%`) and Moving Average (`7.46%`).
- **Governance & verification**: Backed by documented architecture, ERD, data lineage, metric and statistical method dictionaries, plus automated `pytest` and `ruff` checks.

## Limitations & Lessons

- **Simulation scope**: Built on public NYC Open Data snapshots for analytical demonstration rather than official agency auditing; SLA coverage is explicitly segmented into `MAPPED`, `UNMAPPED`, and `NOT_MANAGED` rather than forcing unverified joins.
- **Demand vs. staffing**: Volume forecasts model incoming request demand and should not be equated directly with staffing headcount requirements without agency-specific capacity and routing data.
