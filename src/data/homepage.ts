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
    id: "AI Agent Engineer · QA Enthusiast · Full-Stack Developer",
    en: "AI Agent Engineer · QA Enthusiast · Full-Stack Developer",
  },
  description: {
    id: "Lulusan S1 Teknologi Informasi yang membangun dan menguji sistem AI Agent, aplikasi web, dan mobile untuk sektor kesehatan serta pendidikan. Saya mengintegrasikan AI ke dalam alur pengembangan untuk mempercepat analisis, implementasi kode, dokumentasi, dan eksplorasi solusi.",
    en: "IT graduate who builds and tests AI Agent systems, web platforms, and mobile apps for healthcare and education. I embed AI into my engineering workflow to speed up analysis, coding, documentation, and solution discovery.",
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
      items: ["n8n", "LLM Integration", "Prompt Engineering", "AI Agent Development"],
    },
    {
      iconName: "ShieldCheck",
      id: "Quality Assurance & Testing",
      en: "Quality Assurance & Testing",
      items: ["Black-box Testing", "Regression Testing", "SAST/White-box Testing"],
    },
    {
      iconName: "Layout",
      id: "Web & Mobile Development",
      en: "Web & Mobile Development",
      items: ["Laravel", "CodeIgniter", "Django", "Flask", "React.js", "Flutter", "Python", "Git"],
    },
    {
      iconName: "Server",
      id: "Database & Infrastruktur",
      en: "Database & Infrastructure",
      items: ["MySQL", "MongoDB", "Docker", "Kubernetes"],
    },
    {
      iconName: "Database",
      id: "Data Engineering & ML",
      en: "Data Engineering & ML",
      items: [
        "Data Engineering",
        "Machine Learning",
        "Big Data",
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
      items: ["Canva", "CapCut", "Adobe Photoshop", "Adobe Premiere Pro", "Figma"],
    },
  ],
};
