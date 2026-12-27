export interface CapabilityPillar {
  title: string;
  summary: string;
  outcomes: string[];
}

export const capabilities: CapabilityPillar[] = [
  {
    title: "Data & BI",
    summary:
      "Structured data models, SQL pipelines, and clear reporting systems that turn operational data into reliable decisions.",
    outcomes: [
      "KPI definitions and executive dashboards",
      "Automated ETL and warehouse modeling",
      "Funnel, retention, and cohort analysis",
    ],
  },
  {
    title: "Machine Learning & AI",
    summary:
      "Practical forecasting, classification, and applied AI workflows designed around measurable evaluation and real constraints.",
    outcomes: [
      "Demand forecasting and inventory planning",
      "Risk scoring and classification pipelines",
      "Applied NLP and LLM-assisted workflows",
    ],
  },
  {
    title: "Software & Automation",
    summary:
      "Lightweight web applications, internal tools, and scheduled automations that deliver models and analytics to end users.",
    outcomes: [
      "API-backed analytical tools and interfaces",
      "Workflow automation and reporting scripts",
      "Fast, maintainable web frontends",
    ],
  },
];
