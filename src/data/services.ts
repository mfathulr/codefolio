export interface ServiceOffering {
  id: string;
  title: string;
  audience: string;
  summary: string;
  deliverables: string[];
}

export const serviceOfferings: ServiceOffering[] = [
  {
    id: "analytics-bi",
    title: "Data Analytics & BI Dashboards",
    audience: "For teams needing trustworthy metrics and clear visibility",
    summary:
      "Design data models, SQL transformations, and interactive dashboards that answer recurring business questions without manual spreadsheet work.",
    deliverables: [
      "Metric definitions and data audit",
      "SQL / warehouse transformations",
      "Interactive BI dashboards and documentation",
    ],
  },
  {
    id: "ml-ai",
    title: "Machine Learning & AI Solutions",
    audience: "For organizations applying predictive modeling or AI to operations",
    summary:
      "Develop, validate, and package forecasting, classification, or applied AI workflows with transparent baselines and documented limitations.",
    deliverables: [
      "Problem framing and baseline evaluation",
      "Reproducible training and inference pipeline",
      "Validation report and handoff guide",
    ],
  },
  {
    id: "data-automation",
    title: "Data Automation & Pipelines",
    audience: "For teams replacing repetitive manual reporting and exports",
    summary:
      "Build scheduled ingestion, cleaning, and reporting pipelines that keep datasets consistent and ready for downstream analysis.",
    deliverables: [
      "Automated extraction and validation scripts",
      "Scheduled orchestration and error logging",
      "Runbook for ongoing maintenance",
    ],
  },
  {
    id: "web-apps",
    title: "Web & Application Development",
    audience: "Supporting capability for product interfaces and internal tools",
    summary:
      "Build focused, accessible web applications and interfaces that expose analytical workflows or product experiences cleanly.",
    deliverables: [
      "Responsive frontend implementation",
      "API integration for data or model outputs",
      "Static or lightweight production deployment",
    ],
  },
];

export const engagementProcess = [
  {
    step: "01",
    title: "Discovery",
    detail:
      "Review the business problem, existing data sources, constraints, and what a useful outcome looks like.",
  },
  {
    step: "02",
    title: "Scope",
    detail:
      "Agree on concrete deliverables, data access requirements, milestones, and handoff expectations before starting.",
  },
  {
    step: "03",
    title: "Delivery",
    detail:
      "Build iteratively with clear documentation, reproducible code, and practical walkthroughs for your team.",
  },
];
