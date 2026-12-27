---
title: "Where to Next?"
summary: "Macroeconomic and market intelligence platform evaluating ASEAN-6 expansion candidates using World Bank WDI and IMF WEO data, a layered DuckDB warehouse, YAML-driven Attractiveness vs. Risk scoring, and a live React 19 + ECharts Scenario Lab."
categories:
  - "Data Analytics & BI"
  - "Data Science"
  - "Web & Applications"
projectType: "research"
featured: false
status: "published"
draft: false
date: 2026-12-27
cover: "../../assets/work/where-to-next.png"
coverAlt: "Where to Next? ASEAN-6 Market Intelligence web app showing Regional Overview KPIs for Top RAA Candidate Vietnam, Fastest Real Growth, Combined ASEAN-6 GDP, Combined Population, and PPP versus real GDP growth bubble chart"
coverPosition: "center top"
role: "Analytics Engineer, Data Scientist & Full-Stack Builder"
stack:
  - "Python"
  - "DuckDB"
  - "Parquet"
  - "SQL"
  - "Pandera"
  - "React 19"
  - "TypeScript"
  - "ECharts"
  - "Cloudflare Pages"
demoUrl: "https://where-to-next-7rr.pages.dev/"
repoUrl: "https://github.com/mfathulr/where-to-next"
confidentialityNote: "Level 1 Macroeconomic Screening built on public World Bank WDI and IMF WEO data across ASEAN-6. Narrows six markets to 1–2 priority candidates; shortlisted markets still require Level 2 Commercial Due Diligence (category sizing, tariffs, logistics, and competitor mapping) before capital commitment."
---

## Context & Problem

Comparing headline GDP and inflation side by side rarely settles a regional market-entry debate. Rapid GDP growth can mask macroeconomic volatility, limited purchasing power, or incomplete statistical coverage.

**Where to Next?** structures ASEAN-6 expansion screening (Indonesia, Malaysia, Thailand, Vietnam, Philippines, and Singapore) around a 3-to-5-year decision: where a regional consumer goods and digital commerce company should expand next, why that market stands out, and which macroeconomic risks require preparation.

## Role & Constraints

I designed and implemented the end-to-end intelligence pipeline, covering API ingestion, a DuckDB SQL warehouse, automated data quality validation, a YAML-configured scoring and Monte Carlo engine, automated executive reporting, and the static web application, with explicit analytical safeguards:

- **No silent imputation**: Raw World Bank WDI API v2 and IMF World Economic Outlook (WEO) DataMapper snapshots are stored as immutable Parquet + JSON files and transformed through `staging -> intermediate -> marts` while preserving missingness visibility and observation coverage tracking.
- **Transparent, config-driven scoring**: Market Attractiveness (`0–100`) and Country Risk (`0–100`) are scored independently before deriving Risk-Adjusted Attractiveness (RAA) and four-quadrant positioning; all weights live in YAML configs (`configs/`) rather than hardcoded Python.
- **Zero-backend browser interactivity**: Curated JSON exported from DuckDB (`where_to_next.export.web_data`) powers real-time weight adjustments and Monte Carlo sensitivity directly in the browser.

## Approach & Architecture

- **Data Ingestion, Validation & Warehouse (`src/where_to_next/`, `sql/`)**: Versioned World Bank WDI and IMF WEO ingestion, Pandera schema validation, primary-key uniqueness checks, conservative IQR outlier flagging, and layered DuckDB SQL marts backed by `pytest`, `ruff`, and monthly GitHub Actions refreshes.
- **Analytical Notebooks & Executive Deliverables (`notebooks/`, `reports/`)**: Five Jupyter notebooks covering snapshot auditing, realized growth vs. volatility, Indonesia-baseline benchmarking, Attractiveness vs. Risk scoring, and 250-run Monte Carlo weight sensitivity, paired with automated Markdown/PDF executive briefs, six country profiles, and a presentation deck.
- **Interactive Web Application (`web/`)**: Built with React 19, TypeScript, Vite 6, Tailwind CSS v4, and Apache ECharts across five views (Regional Overview, Country Intelligence, Market Assessment, Scenario Lab, and Data & Methodology). Live at [where-to-next-7rr.pages.dev](https://where-to-next-7rr.pages.dev/).

## Evidence & Results

- **Regional baseline (`2016–2025` window + `2026–2030` IMF outlook)**: Covers a combined ASEAN-6 economy of **US$ 4.10T** and **618M population**, benchmarked explicitly against the Indonesia baseline (`35.3%` of regional GDP, `46.2%` of population).
- **Top expansion candidate**: **Vietnam** leads Risk-Adjusted Attractiveness (`49.0` RAA, `+21.0 pts` ahead of #2 Indonesia) and records the fastest realized real GDP growth (`6.2%`, `+2.1 pp` above the `4.1%` ASEAN-6 average).
- **Sensitivity testing**: Scenario presets (Balanced, Growth-Oriented, and Risk-Averse) and 250-run Monte Carlo weight perturbations verify rank stability rather than relying on a single arbitrary weighting scheme.

## Limitations & Lessons

- **Level 1 screening boundary**: Macroeconomic indicators identify promising structural tailwinds and macro risk exposure, but cannot substitute for Level 2 commercial due diligence (category-level demand, household spending mix, import duties, logistics costs, and incumbent competition).
- **Official forecast uncertainty**: IMF WEO `2026–2030` projections reflect consensus institutional baselines and can shift materially under external trade, commodity, or monetary shocks.
