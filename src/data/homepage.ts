import type { Bilingual } from "./experiences";

export interface EducationData {
  institution: string;
  degree: Bilingual;
  period: string;
  gpa: string;
  focus: Bilingual;
  highlights: Bilingual[];
}

export interface HomepageData {
  name: string;
  subtitle: Bilingual;
  description: Bilingual;
  gpa: string;
  location: Bilingual;
  available: Bilingual;
  education: EducationData;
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
    id: "AI Agent Engineer · Quality Assurance · Data & Full-Stack Developer",
    en: "AI Agent Engineer · Quality Assurance · Data & Full-Stack Developer",
  },
  description: {
    id: "Lulusan S1 Teknologi Informasi dari Universitas 'Aisyiyah Yogyakarta (IPK 3.83 / 4.00) berpengalaman di Quality Assurance (manual & automation), sistem AI Agent, Data Engineering, serta pengembangan web dan mobile untuk sektor manufaktur, kesehatan, dan pendidikan. Terbuka untuk posisi full-time, part-time, maupun freelance (siap relokasi ke seluruh Indonesia atau remote).",
    en: "Information Technology graduate from Universitas 'Aisyiyah Yogyakarta (GPA 3.83 / 4.00) with experience across Quality Assurance (manual & automation), AI Agent systems, Data Engineering, and web & mobile development in manufacturing, healthcare, and education. Open to full-time, part-time, and freelance opportunities (open to relocation across Indonesia or remote).",
  },
  gpa: "3.83 / 4.00",
  location: {
    id: "Sleman, Yogyakarta, Indonesia (Siap Relokasi / Remote)",
    en: "Sleman, Yogyakarta, Indonesia (Open to Relocation & Remote)",
  },
  available: {
    id: "Terbuka untuk Full-Time, Part-Time & Freelance (Siap Relokasi / Remote)",
    en: "Open to Full-Time, Part-Time & Freelance (Open to Relocation & Remote)",
  },
  education: {
    institution: "Universitas 'Aisyiyah Yogyakarta",
    degree: {
      id: "S1 Teknologi Informasi",
      en: "B.Sc. in Information Technology",
    },
    period: "2022 – 2026",
    gpa: "3.83 / 4.00",
    focus: {
      id: "Data Engineering, Machine Learning, AI Agent/LLM, Quality Assurance, dan Full-Stack Web Development.",
      en: "Data Engineering, Machine Learning, AI Agents/LLMs, Quality Assurance, and Full-Stack Web Development.",
    },
    highlights: [
      {
        id: "Mahasiswa Berprestasi Program Studi Teknologi Informasi 2024.",
        en: "Outstanding Student (Mahasiswa Berprestasi), Information Technology Program, 2024.",
      },
      {
        id: "Skripsi terbit di SISTEMASI (SINTA 3, Vol. 15 No. 5, 2026): evaluasi kualitas kode LLM berbasis SAST dan prompt engineering.",
        en: "Thesis published in SISTEMASI (SINTA 3, Vol. 15 No. 5, 2026): SAST evaluation of LLM-generated code quality using prompt engineering.",
      },
      {
        id: "Student Staff Tim Akreditasi Prodi TI (2,5+ tahun) dan Divisi Medkom ITECH Himpunan Mahasiswa Teknologi Informasi (2023–2025).",
        en: "Student Staff on the IT Program Accreditation Team (2.5+ years) and Media & Communications Division, ITECH Student Association (2023–2025).",
      },
    ],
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
        "UAT",
        "Playwright",
        "Selenium",
        "Postman",
        "API Testing",
        "RBAC & Security Testing",
        "Black-box & Regression Testing",
        "SAST / White-box Testing",
        "SonarQube",
        "DeepSource",
        "Jira",
      ],
    },
    {
      iconName: "Layout",
      id: "Web, Mobile & Ekstensi",
      en: "Web, Mobile & Extensions",
      items: [
        "React",
        "Next.js",
        "TypeScript",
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
      items: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Supabase",
        "Docker",
        "Kubernetes",
        "Git & GitHub Actions",
      ],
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
        "Apache Hadoop",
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
