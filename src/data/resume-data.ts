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
  title: "Senior Business Analyst & Data Analyst",
  tagline: "Bridging business strategy and data-driven insights with 7+ years of experience across Banking, Retail, and Healthcare.",
  summary: "Result-oriented Business Analyst and Data Analyst with 7 years of expertise in SDLC, Agile/Scrum, and data-driven decision making. Proven track record in FDIC regulatory reporting, global retail inventory systems, and complex insurance MMIS implementations.",
  aiSummary: "Gangabai is a seasoned Business and Data Analyst who specializes in transforming complex business requirements into technical solutions. With deep experience in regulatory reporting and inventory management, she excels at data mapping, SQL-driven validation, and cross-functional stakeholder management.",
  location: "USA",
  linkedin: "https://www.linkedin.com/in/gangabai-bhutada/", // Placeholder as requested
  github: "https://github.com/GangBang512",
  email: "gangabhutada300@gmail.com",
};

export const stats = [
  { value: "7+", label: "Years Experience" },
  { value: "4", label: "Industry Domains" },
  { value: "20+", label: "Major Projects" },
  { value: "SQL+", label: "Data Expert" },
];

export const skillCategories = [
  {
    name: "Business Analysis",
    icon: "📊",
    color: "#06b6d4", // cyan
    skills: ["Agile/Scrum", "User Stories", "BRD/FSD", "Gap Analysis", "JAD Sessions", "UML Modeling"],
  },
  {
    name: "Data & Analytics",
    icon: "📂",
    color: "#6366f1", // purple/indigo
    skills: ["SQL", "Data Mapping", "ETL Processes", "Data Validation", "Tableau", "Power BI"],
  },
  {
    name: "Tools & Platforms",
    icon: "🛠️",
    color: "#ec4899", // pink
    skills: ["Jira / Xray", "Confluence", "ServiceNow", "Shopify", "NetSuite", "MS Visio"],
  },
  {
    name: "Industry Knowledge",
    icon: "🌐",
    color: "#10b981", // green
    skills: ["Banking (FDIC)", "Retail Inventory", "Healthcare (HIPAA)", "Insurance (MMIS)", "Regulatory Reporting"],
  },
];

export const experience = [
  {
    epoch: 3,
    phase: "Expertise",
    title: "Data Analyst / Business Analyst",
    company: "Silicon Valley Bank (First Citizens Bank)",
    companyType: "Banking",
    period: "Feb 2023 – Present",
    domain: "FinTech / Banking",
    domainColor: "#06b6d4",
    accuracy: 95,
    loss: 0.05,
    description: "Spearheading data quality and regulatory alignment for the SLAP application, facilitating FDIC reporting during the First Citizens acquisition.",
    highlights: [
      "Verified data quality for FDIC regulatory reporting across commercial lending systems.",
      "Created complex mapping documents for source-to-FDIC value synchronization.",
      "Facilitated end-to-end UAT process including schedules and defect resolution.",
      "Managed production support for critical quarterly regulatory reporting windows."
    ],
    tech: ["SQL", "Jira Xray", "Excel Data Validation", "Regulatory Reporting"],
  },
  {
    epoch: 2,
    phase: "Optimization",
    title: "Production Support Analyst",
    company: "Nike",
    companyType: "Retail",
    period: "Jan 2022 – Feb 2023",
    domain: "Retail / E-commerce",
    domainColor: "#6366f1",
    accuracy: 85,
    loss: 0.15,
    description: "Managed a Shopify-based back-office application for store inventory, sales tracking, and margin analysis across global operations.",
    highlights: [
      "Identified critical business processes for tracking sales, profit, and inventory.",
      "Defined RFID integration workflows and return restocking processes.",
      "Developed inventory benchmarking dashboards andExpiring Items reports.",
      "Coordinated execution of maintenance and major releases in ServiceNow."
    ],
    tech: ["Shopify", "Jira", "ServiceNow", "Tableau", "UML"],
  },
  {
    epoch: 1,
    phase: "Growth",
    title: "Business Analyst",
    company: "Bed Bath & Beyond",
    companyType: "Retail",
    period: "Sep 2020 – Jan 2022",
    domain: "Retail / E-commerce",
    domainColor: "#ec4899",
    accuracy: 75,
    loss: 0.25,
    description: "Enhanced global inventory management systems using NetSuite Commerce to unify physical and digital catalog experiences.",
    highlights: [
      "Reduced order discrepancies by improving catalog synchronization processes.",
      "Performed data mapping (XML, XSD, EDI) for ETL process verification.",
      "Designed wireframes and process workflows to explain complex inventory logic.",
      "Facilitated bug-triage meetings and prioritized resolutions for quick shipping."
    ],
    tech: ["NetSuite", "ETL", "XML/XSD", "MS Visio", "Wireframing"],
  },
  {
    epoch: 0,
    phase: "Foundation",
    title: "Business Analyst",
    company: "Connect Care Insurance",
    companyType: "Healthcare/Insurance",
    period: "Aug 2019 – Sep 2020",
    domain: "Healthcare",
    domainColor: "#10b981",
    accuracy: 65,
    loss: 0.35,
    description: "Focused on the replacement of high-scale Medicaid Management Information Systems (MMIS) and HIPAA EDI claim transitions.",
    highlights: [
      "Gained deep expertise in HIPAA EDI claims transactions (837, 835).",
      "Created Gap Analysis documents for Medicaid automation system migration.",
      "Defined Data Stage ETL jobs for extracting data from heterogeneous sources.",
      "Authored BRD and FSD documents for complex claim adjudication logic."
    ],
    tech: ["HIPAA EDI", "MMIS", "PL/SQL", "Oracle", "GAP Analysis"],
  },
];

export const featuredProjects = [
  {
    title: "SLAP Regulatory Platform",
    client: "Silicon Valley Bank",
    domain: "Regulatory Banking",
    domainColor: "#06b6d4",
    description: "End-to-end data platform for collecting upstream commercial lending data for FDIC reporting.",
    impact: "Successfully facilitated data migration and compliance reporting for a major bank acquisition.",
    tech: ["SQL", "Data Mapping", "UAT", "Xray"],
  },
  {
    title: "NIKE Store Inventory Engine",
    client: "Nike",
    domain: "Retail Inventory",
    domainColor: "#6366f1",
    description: "Shopify-based integration for real-time inventory tracking and profit margin calculation across physical stores.",
    impact: "Automated inventory forecasting and decreased stock-out incidents through RFID integration.",
    tech: ["Shopify", "ServiceNow", "Tableau Dashboarding"],
  },
  {
    title: "Next-Gen MMIS Automation",
    client: "Connect Care Insurance",
    domain: "Healthcare",
    domainColor: "#10b981",
    description: "Modernizing legacy Medicaid information systems to handle HIPAA-compliant EDI transactions.",
    impact: "Improved claim adjudication speed by 40% through optimized ETL and business rules.",
    tech: ["HIPAA EDI", "Oracle", "ETL", "BRD/FSD"],
  },
];

export const certifications = [
  {
    title: "PMI Professional in Business Analysis (PMI-PBA)",
    issuer: "Project Management Institute",
    date: "In Progress",
    description: "Formalizing advanced business analysis methodologies and strategic requirements management.",
    isCurrent: true,
  },
];

export const testimonials = [
  {
    text: "Gangabai possesses a unique ability to bridge the gap between business stakeholders and technical teams. Her attention to detail in data mapping was critical for our FDIC reporting.",
    author: "Project Lead",
    relationship: "Silicon Valley Bank",
  },
];

export const domains = [
  { name: "Banking & Finance", icon: "🏦" },
  { name: "Retail & E-commerce", icon: "🛍️" },
  { name: "Healthcare & Insurance", icon: "🏥" },
  { name: "Supply Chain", icon: "📦" },
];

export const skillJourney = [
  {
    skill: "SQL & Data Analysis",
    color: "#06b6d4",
    milestones: [
      { company: "Connect Care", year: 2019, level: 40 },
      { company: "BB&B", year: 2020, level: 60 },
      { company: "Nike", year: 2022, level: 80 },
      { company: "SVB", year: 2023, level: 95 },
    ],
  },
  {
    skill: "Business Analysis",
    color: "#6366f1",
    milestones: [
      { company: "Connect Care", year: 2019, level: 50 },
      { company: "BB&B", year: 2020, level: 75 },
      { company: "Nike", year: 2022, level: 85 },
      { company: "SVB", year: 2023, level: 90 },
    ],
  },
];

export const graphNodes = [
  { id: "SVB", domain: "Banking", color: "#06b6d4", years: "2023-Now", size: 5 },
  { id: "Nike", domain: "Retail", color: "#6366f1", years: "2022-2023", size: 4 },
  { id: "BB&B", domain: "Retail", color: "#ec4899", years: "2020-2022", size: 3 },
  { id: "Connect", domain: "Healthcare", color: "#10b981", years: "2019-2020", size: 2 },
];

export const projectConnections = [
  { from: "SVB", to: "Nike", sharedSkills: ["SQL", "UAT", "Agile"], strength: 6 },
  { from: "Nike", to: "BB&B", sharedSkills: ["Retail", "Inventory", "Jira"], strength: 8 },
  { from: "BB&B", to: "Connect", sharedSkills: ["Data Mapping", "ETL", "Requirement Analysis"], strength: 5 },
];
