import { 
  Briefcase, 
  Database, 
  BarChart3, 
  ShieldCheck, 
  Globe, 
  Terminal,
  Layers,
  Search,
  Code2,
  Workflow
} from "lucide-react";

export const personalInfo = {
  name: "Gangabai Bhutada",
  title: "Software Engineering Evaluator / Technical Analyst",
  tagline: "Strategic and detail-oriented technical analyst with 7+ years delivering and assessing data-centric technology solutions for AI and beyond.",
  summary: "Software Engineering Evaluator and Technical Analyst with 7+ years of experience across IT, data, banking, and retail domains. Proven expertise in software quality assessment, AI code review, RLHF pipelines, and data analysis. Collaborative problem-solver bridging software engineering, data architecture, and end-user requirements.",
  aiSummary: "Gangabai leverages her deep background as a Business and Data Analyst to excel in AI Code Evaluation. She brings structured rationale documentation, defect diagnosis across Java/Python/JS, and scalable data assessment skills to frontier AI research, while maintaining a strong foundation in SQL, ETL, and system verification.",
  location: "USA",
  linkedin: "https://www.linkedin.com/in/gangabai-bhutada/",
  github: "https://github.com/GangBang512",
  email: "gangabhutada300@gmail.com",
};

export const stats = [
  { value: "7+", label: "Years Experience" },
  { value: "3+", label: "Programming Languages" },
  { value: "10+", label: "Major Systems Evaluated" },
  { value: "AI+", label: "RLHF Expert" },
];

export const skillCategories = [
  {
    name: "AI & Code Evaluation",
    icon: "🧠",
    color: "#8b5cf6", // violet
    skills: ["AI Code Review", "RLHF Pipelines", "Model Evaluation", "Static Analysis", "Code Quality Scoring"],
  },
  {
    name: "Software & Languages",
    icon: "💻",
    color: "#f59e0b", // amber
    skills: ["Python", "Java", "JavaScript/TypeScript", "SQL", "PL/SQL"],
  },
  {
    name: "Data & Analytics",
    icon: "📂",
    color: "#6366f1", // purple/indigo
    skills: ["Data Mapping", "ETL Processes", "Data Validation", "Tableau", "Power BI"],
  },
  {
    name: "Business Analysis",
    icon: "📊",
    color: "#06b6d4", // cyan
    skills: ["Agile/Scrum", "UML Modeling", "Gap Analysis", "UAT Testing", "System Architecture Documentation"],
  },
];

export const experience = [
  {
    epoch: 6,
    phase: "AI Mastery",
    title: "Software Engineering Evaluator (AI Code Review)",
    company: "Turing",
    companyType: "Technology / AI",
    period: "Jan 2025 – Present",
    domain: "AI Research",
    domainColor: "#8b5cf6",
    accuracy: 98,
    loss: 0.02,
    description: "Evaluating and refining AI-generated code against industry benchmarks for frontier AI research and LLM training.",
    highlights: [
      "Engineered high-quality Java, Python, and JS/TS datasets for LLM benchmarking.",
      "Diagnosed and corrected logic errors, vulnerabilities, and anti-patterns in code.",
      "Designed verification mechanisms and test suites to automatically validate functional correctness.",
      "Authored structured evaluation rationales and scored code against multi-dimensional rubrics for RLHF."
    ],
    tech: ["Python", "Java", "TypeScript", "RLHF", "Model Evaluation"],
  },
  {
    epoch: 5,
    phase: "Data Scaling",
    title: "Data Analyst",
    company: "Silicon Valley Bank",
    companyType: "Banking",
    period: "Sept 2023 – Jan 2025",
    domain: "FinTech / Banking",
    domainColor: "#06b6d4",
    accuracy: 95,
    loss: 0.05,
    description: "Modernized the CRM ecosystem by integrating legacy data into a centralized platform and delivering executive reports.",
    highlights: [
      "Evaluated data structures and transformation mappings for secure financial data access.",
      "Directed end-to-end delivery aligning data workflows across engineering and security.",
      "Authored process flow diagrams and functional data mapping documents.",
      "Monitored project risks and tested validation phases to ensure regulatory compliance."
    ],
    tech: ["SQL", "Data Mapping", "Process Flow", "Executive Reporting"],
  },
  {
    epoch: 4,
    phase: "System Architecture",
    title: "IT Business Analyst",
    company: "JP Morgan Chase",
    companyType: "Banking",
    period: "Sept 2022 – Sept 2023",
    domain: "Banking",
    domainColor: "#3b82f6",
    accuracy: 90,
    loss: 0.10,
    description: "Mapped current-state workflows, designed system integrations, and tested performance in ServiceNow/CRM deployments.",
    highlights: [
      "Mapped current-state data workflows and co-designed integrations to identify gaps.",
      "Implemented Power BI dashboards to evaluate payment module performance.",
      "Conducted rigorous analysis to prototype and improve UI designs for usability.",
      "Designed comprehensive test scripts to verify business requirements."
    ],
    tech: ["Power BI", "SQL", "ServiceNow", "CRM", "Test Planning"],
  },
  {
    epoch: 3,
    phase: "Process Engineering",
    title: "Business Analyst",
    company: "RBC Financial / Connect Care",
    companyType: "Finance / Healthcare",
    period: "Apr 2019 – Aug 2022",
    domain: "Finance & Healthcare",
    domainColor: "#10b981",
    accuracy: 85,
    loss: 0.15,
    description: "Streamlined systems across commercial loans (RBC) and Medicaid claims (Connect Care), focusing on EDI logic and reporting.",
    highlights: [
      "Guided implementation of AFS Commercial Loan Origination system and prototyped architectural scopes.",
      "Led technical analysis to replace legacy MMIS with modernized HIPAA EDI transaction systems.",
      "Leveraged complex SQL to validate data patterns, resolve structural logic errors, and forecast trends.",
      "Managed MS CRM Dynamics defect tracking and designed Tableau/Power BI visualizations."
    ],
    tech: ["SQL", "HIPAA EDI", "Tableau", "UML", "Agile"],
  },
  {
    epoch: 2,
    phase: "Integration",
    title: "Business Analyst",
    company: "Nike / Santander Bank",
    companyType: "Retail / Banking",
    period: "Mar 2017 – Mar 2019",
    domain: "Retail & Banking",
    domainColor: "#ec4899",
    accuracy: 80,
    loss: 0.20,
    description: "Drove Shopify integrations and AML tools via strict Agile methodology, enhancing inventory logic and compliance monitoring.",
    highlights: [
      "Authored UML, Activity, and Swimlane diagrams to document complex system architectures (Nike).",
      "Evaluated inventory KPIs across SDLC and tracked Shopify enhancements (Nike).",
      "Contributed to Actico AML system to automate fraud prevention and validate datasets via SQL (Santander).",
      "Participated in rigorous UAT bug tracking and static analysis on KYC segments."
    ],
    tech: ["Shopify", "UML", "Actico AML", "API Integrations", "Jira"],
  }
];

export const featuredProjects = [
  {
    title: "Frontier AI LLM Benchmarking",
    client: "Turing",
    domain: "AI Research",
    domainColor: "#8b5cf6",
    description: "Engineered critical datasets and solved boundary-case logic in Java, Python, and TypeScript to train next-gen language models.",
    impact: "Enhanced model reliability and functional correctness through rigorous RLHF methodology.",
    tech: ["Python", "Java", "Code Review", "RLHF"],
  },
  {
    title: "CRM Ecosystem Modernization",
    client: "Silicon Valley Bank",
    domain: "Banking Data",
    domainColor: "#06b6d4",
    description: "Integrated fragmented legacy data sources into scalable configurations for secure executive dashboards.",
    impact: "Accelerated compliance reporting and enabled data-driven executive business insights.",
    tech: ["SQL", "Data Workflow Architecture", "Compliance Testing"],
  },
  {
    title: "Payment Module Prototyping",
    client: "JP Morgan Chase",
    domain: "Payment Systems",
    domainColor: "#3b82f6",
    description: "Redesigned operational UIs and integrated business workflows during ServiceNow capability deployments.",
    impact: "Improved workflow tracking and user operational interaction latency.",
    tech: ["Power BI", "ServiceNow", "UI Prototyping"],
  },
];

export const certifications = [
  {
    title: "Master's degree in public administration",
    issuer: "S.R.T.M.U., Nanded, Maharashtra",
    date: "June 2005",
    description: "Graduated with 4.5 GPA, laying a strong analytical and organizational foundation.",
    isCurrent: false,
  },
];

export const testimonials = [
  {
    text: "Gangabai possesses a unique ability to bridge the gap between business stakeholders and technical code implementation. Her attention to detail in code evaluation is critical for our AI pipelines.",
    author: "Technical Lead",
    relationship: "Turing",
  },
];

export const domains = [
  { name: "AI & Machine Learning", icon: "🧠" },
  { name: "Banking & Finance", icon: "🏦" },
  { name: "Healthcare & Insurance", icon: "🏥" },
  { name: "Retail Operations", icon: "🛍️" },
];

export const skillJourney = [
  {
    skill: "Code Evaluation & Analysis",
    color: "#8b5cf6",
    milestones: [
      { company: "Connect Care", year: 2019, level: 30 },
      { company: "JP Morgan", year: 2022, level: 50 },
      { company: "SVB", year: 2024, level: 75 },
      { company: "Turing", year: 2025, level: 98 },
    ],
  },
  {
    skill: "SQL & Data Validation",
    color: "#06b6d4",
    milestones: [
      { company: "Santander", year: 2018, level: 50 },
      { company: "Connect Care", year: 2020, level: 75 },
      { company: "RBC", year: 2022, level: 85 },
      { company: "SVB", year: 2023, level: 95 },
    ],
  },
];

export const graphNodes = [
  { id: "Turing", domain: "AI", color: "#8b5cf6", years: "2025-Now", size: 5 },
  { id: "SVB", domain: "Banking", color: "#06b6d4", years: "2023-2025", size: 4 },
  { id: "JPMC", domain: "Banking", color: "#3b82f6", years: "2022-2023", size: 3 },
  { id: "RBC/CC", domain: "Finance/Health", color: "#10b981", years: "2019-2022", size: 3 },
  { id: "Nike", domain: "Retail", color: "#ec4899", years: "2017-2019", size: 2 },
];

export const projectConnections = [
  { from: "Turing", to: "SVB", sharedSkills: ["Data Analysis", "Testing", "Logic Correction"], strength: 8 },
  { from: "SVB", to: "JPMC", sharedSkills: ["Banking Code", "SQL", "Power BI"], strength: 7 },
  { from: "JPMC", to: "RBC/CC", sharedSkills: ["Requirements", "UAT", "ServiceNow"], strength: 6 },
  { from: "RBC/CC", to: "Nike", sharedSkills: ["SQL", "Integration", "UML"], strength: 5 },
];
