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
  location: Bilingual;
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
    id: "Lulusan S1 Teknologi Informasi (IPK 3,83/4,00) dengan minat di bidang AI Agent & LLM, Software Quality Assurance, Data Engineering, serta Full-Stack Development. Berpengalaman membangun dan menguji sistem AI Agent, pipeline data, serta aplikasi web dan mobile yang digunakan langsung di sektor manufaktur, kesehatan, dan pendidikan. Terbiasa mengintegrasikan AI ke dalam workflow pengembangan dan pengujian untuk mempercepat analisis, coding, dokumentasi, pembuatan aset visual, serta eksplorasi solusi teknis.",
    en: "Information Technology graduate (GPA 3.83/4.00) focused on AI Agents & LLMs, Software Quality Assurance, Data Engineering, and Full-Stack Development. Experienced in building and testing AI Agent workflows, data pipelines, and web and mobile applications deployed across manufacturing, healthcare, and education. Accustomed to integrating AI into engineering and QA workflows to speed up analysis, coding, documentation, visual asset creation, and technical problem-solving.",
  },
  location: {
    id: "Sleman, Yogyakarta",
    en: "Sleman, Yogyakarta",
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
        id: "Student Staff Tim Akreditasi Program Studi Teknologi Informasi (2,5+ tahun), membantu penyusunan dan pengelolaan dokumen akreditasi prodi.",
        en: "Student Staff on the Information Technology Program Accreditation Team (2.5+ years), assisting with drafting and managing accreditation documents.",
      },
      {
        id: "Divisi Media & Komunikasi (Medkom) ITECH selama 2 periode (2023–2025), menangani dokumentasi acara, desain publikasi, dan pengelolaan media sosial organisasi.",
        en: "Media & Communications Division (Medkom) at ITECH Student Association for 2 terms (2023–2025), handling event coverage, visual assets, and organization social channels.",
      },
      {
        id: "Aktif di riset terapan: skripsi evaluasi keamanan kode LLM berbasis SAST (terbit di SISTEMASI, SINTA 3) serta anggota penelitian hibah BIMA untuk sistem prediksi preeklamsia.",
        en: "Active in applied research: undergraduate thesis on SAST-based LLM code security evaluation (published in SISTEMASI, SINTA 3) and team member on a BIMA grant for a preeclampsia prediction system.",
      },
      {
        id: "Ketua Kelompok KKN Pedukuhan Dabag 2, Kulon Progo, sekaligus pembicara PKM pelatihan Canva untuk pelaku UMKM di PRA Ngadisuryan Yogyakarta.",
        en: "Team Leader for the KKN community service program in Dabag 2, Kulon Progo, and speaker for a Canva workshop for local SMEs at PRA Ngadisuryan, Yogyakarta.",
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
