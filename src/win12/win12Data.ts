// Content + config for the Windows 12 / Fluent OS lens.
// Reuses the shared project catalog; other content mirrors the SWE lens.

export const OS_SECTIONS = [
  { id: "os-hero", label: "Home" },
  { id: "os-about", label: "About" },
  { id: "os-skills", label: "Skills" },
  { id: "os-projects", label: "Projects" },
  { id: "os-experience", label: "Experience" },
  { id: "os-education", label: "Education" },
  { id: "os-contact", label: "Contact" },
] as const;

export const OS_SOCIALS = {
  github: "https://github.com/MananShah05",
  linkedin: "https://www.linkedin.com/in/mananshah001/",
  behance: "https://www.behance.net/mananshah01",
  email: "mananshah.ms.01@gmail.com",
  resume:
    "https://drive.google.com/drive/folders/1wxNikownhCSbqn9dmFCRce7f4ZjpgjuU?usp=sharing",
};

export const OS_STATS = [
  { value: "Final Year", label: "B.Tech IT" },
  { value: "DJSCE", label: "Mumbai" },
  { value: "NLP & ML", label: "Focus Area" },
  { value: "Open", label: "to Work", live: true },
];

export interface SkillModule {
  category: string;
  proficiency: number; // 0-100
  skills: string[];
}

export const OS_SKILLS: SkillModule[] = [
  {
    category: "ML & AI",
    proficiency: 92,
    skills: ["NLP", "Transformers", "PyTorch", "TensorFlow", "scikit-learn", "OCR"],
  },
  {
    category: "Languages",
    proficiency: 88,
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "C", "C++"],
  },
  {
    category: "Backend & APIs",
    proficiency: 85,
    skills: ["FastAPI", "Flask", "Node.js", "REST", "PostgreSQL", "Docker"],
  },
  {
    category: "Data & Frontend",
    proficiency: 80,
    skills: ["Pandas", "NumPy", "React", "Next.js", "Tailwind", "Vector DBs"],
  },
];

export interface ExperienceEntry {
  role: string;
  org: string;
  period: string;
  bullets: string[];
}

export const OS_EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Data Analytics Intern",
    org: "Stratezic",
    period: "2025 — Present",
    bullets: [
      "Built Python ETL pipelines that consolidated multi-source performance data, cutting manual reporting effort by ~40%.",
      "Standardized heterogeneous datasets with Pandas into analysis-ready tables for downstream reporting.",
      "Shipped interactive KPI dashboards and cohort analysis surfacing actionable growth insights.",
    ],
  },
  {
    role: "Business Development Intern",
    org: "Hirji Logipack",
    period: "2025",
    bullets: [
      "Segmented market data with advanced Excel modeling (PivotTables, INDEX/MATCH) to quantify addressable demand.",
      "Built lead-scoring models and cost-benefit dashboards presented to senior management.",
    ],
  },
];

export interface EducationEntry {
  institution: string;
  detail: string;
  meta: string;
  period: string;
}

export const OS_EDUCATION: EducationEntry[] = [
  {
    institution: "Dwarkadas J. Sanghvi College of Engineering",
    detail: "B.Tech, Information Technology",
    meta: "CGPA 8.65 · Honours in DevOps 9.5",
    period: "2023 — 2027",
  },
  {
    institution: "Savitridevi Hariram Agarwal Intl. School",
    detail: "IGCSE — Science",
    meta: "10th Grade 92.14%",
    period: "2020 — 2021",
  },
];

export interface OsCert {
  title: string;
  org: string;
  href?: string;
}

export const OS_CERTS: OsCert[] = [
  { title: "AMFI Certification", org: "Assoc. of Mutual Funds in India" },
  { title: "NISM Certification", org: "National Institute of Securities Markets" },
  {
    title: "Machine Learning Specialization",
    org: "DeepLearning.AI / Stanford",
    href: "https://www.coursera.org/account/accomplishments/verify/7YHB76EGGY1H",
  },
  { title: "McKinsey Forward Program", org: "McKinsey & Company" },
];
