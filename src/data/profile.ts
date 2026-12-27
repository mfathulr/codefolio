export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  engagementType: "Full-time" | "Program / Virtual Internship" | "Academic";
  summary: string;
}

export interface ExternalLink {
  label: string;
  url: string;
}

export interface ProfileConfig {
  wordmark: string;
  fullName: string;
  shortName: string;
  roleLine: string;
  location: string;
  heroHeadline: string;
  heroCtaLabel: string;
  heroCtaHref: string;
  bio: string[];
  contact: {
    email: string;
    /** WhatsApp direct chat link */
    whatsapp: { display: string; url: string } | null;
    /** Candidate GitHub profile; verify ownership before final public release */
    github: string | null;
    /** Verified LinkedIn URL */
    linkedin: string | null;
    /** Set to public path (e.g. "/cv.pdf") once redacted CV is approved */
    cvUrl: string | null;
    /** Add verified freelance marketplace profiles when ready */
    freelanceLinks: ExternalLink[];
  };
  experience: ExperienceEntry[];
  education: {
    degree: string;
    institution: string;
    details: string;
  }[];
  skills: {
    group: string;
    items: string[];
  }[];
}

export const profile: ProfileConfig = {
  wordmark: "Fathul",
  fullName: "Muhammad Fathul Radhiansyah",
  shortName: "Fathul Radhiansyah",
  roleLine: "Data Scientist · BI Developer · ML Engineer",
  location: "Jakarta, Indonesia",
  heroHeadline: "I build intelligent solutions.",
  heroCtaLabel: "Explore my work",
  heroCtaHref: "/work/",
  bio: [
    "I'm Muhammad Fathul Radhiansyah, a Data Scientist, BI Developer, and Machine Learning Engineer with a Mathematics background from Universitas Diponegoro.",
    "My work spans the data lifecycle, from SQL modeling and ETL pipelines to demand forecasting, predictive modeling, and decision-ready BI dashboards.",
    "Alongside my professional work, I teach and mentor aspiring data practitioners through practical Python, SQL, statistics, and machine learning workflows.",
  ],
  contact: {
    email: "muhammadfathul386@gmail.com",
    whatsapp: {
      display: "+62 823-5098-6713",
      url: "https://wa.me/6282350986713",
    },
    github: "https://github.com/mfathulr",
    linkedin: "https://www.linkedin.com/in/muhammadfathul/",
    cvUrl: null,
    freelanceLinks: [],
  },
  experience: [
    {
      period: "2025 - Present",
      role: "Data Scientist",
      organization: "PT Trakindo Utama",
      engagementType: "Full-time",
      summary:
        "Developing demand forecasting, inventory planning, and AI-driven classification workflows to support operational decision-making.",
    },
    {
      period: "2024 - 2025",
      role: "Junior Data Scientist & Instructor",
      organization: "Pacmann",
      engagementType: "Full-time",
      summary:
        "Worked on conversion funnel analysis, product dashboards, student performance analysis, and ML modeling while teaching and mentoring data science cohorts.",
    },
    {
      period: "2024",
      role: "Data Scientist",
      organization: "ID/X Partners",
      engagementType: "Program / Virtual Internship",
      summary:
        "Completed a project-based credit risk classification model evaluating borrower creditworthiness.",
    },
    {
      period: "2024",
      role: "BI Analyst",
      organization: "Bank Muamalat",
      engagementType: "Program / Virtual Internship",
      summary:
        "Built a digital user churn analysis dashboard focused on customer retention insights.",
    },
  ],
  education: [
    {
      degree: "B.Sc. in Mathematics",
      institution: "Universitas Diponegoro",
      details: "GPA 3.72 / 4.00 · Linear Algebra Teaching Assistant (Python-based)",
    },
  ],
  skills: [
    {
      group: "Data Science & ML",
      items: ["Python", "scikit-learn", "PyTorch", "Time Series Forecasting", "Pandas", "NumPy"],
    },
    {
      group: "Data Engineering & SQL",
      items: ["SQL", "PostgreSQL", "BigQuery", "Airflow", "dbt"],
    },
    {
      group: "BI & Visualization",
      items: ["Metabase", "Tableau", "Looker", "Matplotlib", "Seaborn"],
    },
    {
      group: "Applications & Tooling",
      items: ["TypeScript", "FastAPI", "Astro", "Git", "Linux", "Google Cloud"],
    },
  ],
};
