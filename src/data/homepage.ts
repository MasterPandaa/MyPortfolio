import type { Bilingual } from "./experiences";

export interface HomepageData {
  name: string;
  subtitle: Bilingual;
  description: Bilingual;
  gpa: string;
  location: Bilingual;
  available: Bilingual;
  skillGroups: {
    iconName: string;
    id: string;
    en: string;
    items: string[];
  }[];
}

export const homepageData: HomepageData = {
  name: "Muhammad Luthfi Abdillah",
  subtitle: {
    id: "AI Agent Engineer · Quality Assurance · Full-Stack Developer",
    en: "AI Agent Engineer · Quality Assurance · Full-Stack Developer",
  },
  description: {
    id: "Lulusan S1 Teknologi Informasi yang berfokus pada Quality Assurance, sistem AI Agent, serta pengembangan aplikasi web dan mobile untuk sektor manufaktur, kesehatan, dan pendidikan. Saya mengintegrasikan AI ke dalam alur kerja untuk mempercepat analisis, pengujian, implementasi, dan dokumentasi.",
    en: "IT graduate focused on Quality Assurance, AI Agent systems, and web & mobile development across manufacturing, healthcare, and education. I integrate AI into my engineering workflow to accelerate analysis, testing, implementation, and documentation.",
  },
  gpa: "3.83 / 4.00",
  location: {
    id: "Yogyakarta, Indonesia",
    en: "Yogyakarta, Indonesia",
  },
  available: {
    id: "Tersedia untuk kolaborasi",
    en: "Available for collaboration",
  },
  skillGroups: [
    {
      iconName: "Bot",
      id: "AI Agent & LLM",
      en: "AI Agent & LLM",
      items: [
        "AI Agent Development",
        "n8n",
        "LLM Integration",
        "Prompt Engineering",
        "MCP (Model Context Protocol)",
        "Gemini API",
        "OpenAI",
      ],
    },
    {
      iconName: "ShieldCheck",
      id: "Quality Assurance & Testing",
      en: "Quality Assurance & Testing",
      items: [
        "E2E Testing",
        "Playwright",
        "API Testing",
        "RBAC & Security Testing",
        "Black-box & Regression Testing",
        "SAST / White-box Testing",
        "Jira",
      ],
    },
    {
      iconName: "Layout",
      id: "Web, Mobile & Ekstensi",
      en: "Web, Mobile & Extensions",
      items: [
        "React",
        "TypeScript",
        "TanStack Start",
        "Tailwind CSS",
        "Laravel",
        "CodeIgniter",
        "Django",
        "Flask",
        "Flutter",
        "Chrome Extensions (MV3)",
      ],
    },
    {
      iconName: "Server",
      id: "Database & Infrastruktur",
      en: "Database & Infrastructure",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "Kubernetes", "Git & GitHub Actions"],
    },
    {
      iconName: "Database",
      id: "Data Engineering & ML",
      en: "Data Engineering & ML",
      items: [
        "Python",
        "Scikit-Learn",
        "PyTorch Geometric",
        "Pandas",
        "Apache Spark",
        "Apache Kafka",
        "ETL Pipeline",
        "Web Scraping",
      ],
    },
    {
      iconName: "Palette",
      id: "Desain & Kreatif",
      en: "Creative & Design Tools",
      items: ["Figma", "Canva", "Adobe Photoshop", "Adobe Premiere Pro", "CapCut"],
    },
  ],
};
