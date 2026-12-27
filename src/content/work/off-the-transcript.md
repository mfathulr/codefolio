---
title: "Off the Transcript"
summary: "Observational machine learning study and decoupled research observatory examining how social and academic context relates to student depression survey outcomes across 4,464 responses."
categories:
  - "Data Science"
  - "AI & Machine Learning"
  - "Web & Applications"
projectType: "research"
featured: true
featuredOrder: 1
status: "published"
draft: false
cover: "../../assets/work/off-the-transcript.png"
coverAlt: "Off the Transcript web observatory showing the student mental health research overview, cross-validated model performance summary, and subgroup blind spot warning"
coverPosition: "center top"
role: "Researcher, ML Engineer & Full-Stack Builder"
stack:
  - "Python"
  - "scikit-learn"
  - "FastAPI"
  - "React 19"
  - "TypeScript"
  - "Recharts"
  - "Cloudflare Pages"
  - "Render"
demoUrl: "https://off-the-transcript.pages.dev/"
repoUrl: "https://github.com/mfathulr/off-the-transcript"
confidentialityNote: "Educational research study built on aggregated survey data (n = 4,464). Strictly an exploratory research presentation of recorded survey outcomes, never a clinical diagnostic, personal screening, or administrative decision tool."
---

## Context & Problem

Standard academic metrics alone rarely explain student mental health outcomes. This study investigates how social context (peer support, relationship status, living conditions) and academic standing relate to recorded depression outcomes across **4,464 university student survey responses**.

Rather than presenting a black-box score, the project was built to surface empirical patterns, modeling trade-offs, calibration behavior, and subgroup blind spots transparently.

## Role & Constraints

I led the end-to-end research pipeline, statistical analysis, modeling evaluation, backend API, and interactive web observatory under strict methodological and safety constraints:

- **Research-only scope**: The system is strictly an educational research presentation of the recorded `Depression=Yes` survey outcome, not a clinical diagnostic or personal screening tool.
- **Safety gates in the API & UI**: Arbitrary personal feature inference is disabled (`POST /api/demo/behavior` accepts only four predefined synthetic example profiles and returns `403` for arbitrary feature payloads).
- **Leakage & confounding removal**: Two survey fields (`Health_condition` and `Home_division`) were removed upfront to prevent target leakage and geographic confounding.

## Approach & Architecture

The project combines a reproducible Python research pipeline (`notebooks/00_data_preparation.ipynb` through `05_student_clustering.ipynb` and `src/research/`) with a decoupled web architecture:

- **Frontend (Cloudflare Pages)**: React 19, TypeScript, Vite 6, Tailwind CSS v4, and Recharts serving Overview (`/`), Model Insights (`/model`), Cohorts & Audits (`/cohorts`), and a synthetic Behavior Explorer (`/behavior`). Live at [off-the-transcript.pages.dev](https://off-the-transcript.pages.dev/).
- **Backend API (Render Docker Web Service)**: FastAPI (`app/backend/main.py`) with Pydantic v2 schemas serving validated aggregate-only research exports, model metadata, and synthetic demo profiles. Live at [off-the-transcript-api.onrender.com](https://off-the-transcript-api.onrender.com/) ([OpenAPI Docs](https://off-the-transcript-api.onrender.com/docs)).

## Evidence & Results

Internal evaluation was conducted via **3×5×3 repeated nested cross-validation** across **3,571 development survey records** (961 positive labels; 26.9% prevalence), with 893 historical holdout records kept untouched during final model development:

- **Average Precision**: `0.503`
- **ROC-AUC**: `0.744`
- **Brier Score**: `0.1679` (Brier Skill Score: `0.146`)
- **Log Loss**: `0.5012`

Before modeling, exploratory analysis showed that 311 of 684 identical socio-demographic profiles still contained both positive and negative outcomes, underscoring the limits of survey-level socio-demographic predictors.

## Limitations & Lessons

- **Critical subgroup blind spot**: Among 134 students with a positive survey label in the In a Relationship subgroup (`n = 1,173`), Random Forest flagged `0/134` at a fixed `0.50` probability cutoff across all validation repeats. This shows that a `0.744` overall ROC-AUC does not guarantee reliable subgroup detection.
- **No external validation**: No independent external validation has been performed on the final sigmoid-calibrated Random Forest artifact (`models/research_pipeline.joblib`), and no clinical or transportability claims are made.
