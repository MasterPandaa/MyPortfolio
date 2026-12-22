export type AchievementCategory = "award" | "publication";
export type PublicationType = "research" | "community";

export interface AchievementItem {
  id: number;
  slug: string;
  category: AchievementCategory;
  title: string;
  subtitle: { id: string; en: string };
  description: { id: string; en: string };
  keywords: string[];
  year: number;
  issuer?: string;
  publicationType?: PublicationType;
  journal?: string;
  thumbnail?: string;
  certificateUrl?: string;
  doiUrl?: string;
}

export const categoryMeta: Record<
  AchievementCategory,
  { id: string; en: string; gradient: string }
> = {
  award: {
    id: "Penghargaan",
    en: "Awards",
    gradient: "from-[oklch(0.6_0.14_60)] via-[oklch(0.65_0.15_45)] to-[oklch(0.55_0.16_30)]",
  },
  publication: {
    id: "Publikasi",
    en: "Publications",
    gradient: "from-[oklch(0.45_0.11_200)] via-accent to-accent-glow",
  },
};

export const publicationTypeMeta: Record<
  PublicationType,
  { id: string; en: string; dot: string; text: string; bg: string }
> = {
  research: {
    id: "Riset",
    en: "Research",
    dot: "bg-accent",
    text: "text-accent",
    bg: "bg-accent/10 border-accent/30",
  },
  community: {
    id: "Pengabdian",
    en: "Community Service",
    dot: "bg-emerald-500",
    text: "text-emerald-700 dark:text-emerald-300",
    bg: "bg-emerald-500/10 border-emerald-500/30",
  },
};

export const achievementItems: AchievementItem[] = [
  // ===== Publikasi Ilmiah (2) =====
  {
    id: 1,
    slug: "sast-llm-code-quality",
    category: "publication",
    title: "SAST Implementation for Evaluating LLM-Generated Code Quality using Prompt Engineering",
    subtitle: {
      id: "Evaluasi kualitas dan keamanan kode LLM melalui SAST (SINTA 3)",
      en: "Evaluating LLM-generated code quality and security via SAST (SINTA 3)",
    },
    description: {
      id: "Publikasi skripsi bersama Tikaridha Hardiani di SISTEMASI (Vol. 15, No. 5, hal. 1873–1885, 26 Mei 2026) yang mengaudit kode keluaran LLM menggunakan SAST pada 218 eksperimen prompt engineering.",
      en: "Thesis publication co-authored with Tikaridha Hardiani in SISTEMASI (Vol. 15, No. 5, pp. 1873–1885, May 26, 2026), evaluating LLM-generated code security and quality across 218 prompt engineering experiments using SAST.",
    },
    keywords: ["SAST", "LLM", "Prompt Engineering", "SINTA 3"],
    year: 2026,
    publicationType: "research",
    journal: "SISTEMASI: Jurnal Sistem Informasi (Vol. 15, No. 5, pp. 1873–1885, SINTA 3)",
    doiUrl: "https://doi.org/10.32520/stmsi.v15i5.6395",
  },
  {
    id: 2,
    slug: "si-cuti-asri-medical-center",
    category: "publication",
    title: "Perancangan Sistem Informasi Cuti Berbasis Web pada Rumah Sakit Asri Medical Center",
    subtitle: {
      id: "Digitalisasi pengajuan dan persetujuan cuti rumah sakit",
      en: "Digitizing hospital employee leave request and approval workflows",
    },
    description: {
      id: "Publikasi bersama Danur Wijayanto di Jurnal Sistem Informasi dan Bisnis Cerdas (SIBC, Vol. 18, No. 1, hal. 83–92, 28 Februari 2025) tentang perancangan dan pengujian black-box sistem cuti berbasis web di RS AMC Muhammadiyah Yogyakarta.",
      en: "Co-authored with Danur Wijayanto in Jurnal Sistem Informasi dan Bisnis Cerdas (SIBC, Vol. 18, No. 1, pp. 83–92, Feb 28, 2025), covering the design and black-box testing of a web-based leave management system at RS AMC Muhammadiyah Yogyakarta.",
    },
    keywords: ["Sistem Informasi", "Web", "Rumah Sakit", "Black-box Testing"],
    year: 2025,
    publicationType: "research",
    journal: "Jurnal Sistem Informasi dan Bisnis Cerdas (SIBC, Vol. 18, No. 1, pp. 83–92)",
    doiUrl: "https://doi.org/10.33005/sibc.v18i1.419",
  },

  // ===== Publikasi Pengabdian Masyarakat (2) =====
  {
    id: 3,
    slug: "pkm-pra-ngadisuryan",
    category: "publication",
    title: "Pemanfaatan Canva Untuk Pembuatan Media Presentasi di Lingkungan PRA Ngadisuryan",
    subtitle: {
      id: "Pelatihan media presentasi dan literasi digital warga PRA Ngadisuryan",
      en: "Presentation media training and digital literacy at PRA Ngadisuryan",
    },
    description: {
      id: "Artikel pengabdian masyarakat yang terbit di Jurnal Pengabdian UntukMu NegeRI (JPUMRI, Vol. 9, No. 2, 2025) tentang pendampingan dan praktik pembuatan media presentasi memakai Canva untuk ibu-ibu dan remaja putri di lingkungan PRA Ngadisuryan.",
      en: "Community service publication in Jurnal Pengabdian UntukMu NegeRI (JPUMRI, Vol. 9, No. 2, 2025) covering hands-on Canva presentation media training for women and youth at PRA Ngadisuryan.",
    },
    keywords: ["Pengabdian", "Canva", "Literasi Digital", "PRA Ngadisuryan"],
    year: 2025,
    publicationType: "community",
    journal: "Jurnal Pengabdian UntukMu NegeRI (JPUMRI, Vol. 9, No. 2)",
    doiUrl: "https://doi.org/10.37859/jpumri.v9i2.9308",
  },
  {
    id: 4,
    slug: "kkn-dabag-2",
    category: "publication",
    title:
      'Pemberdayaan Masyarakat Terpadu "Dabag Sehat, Cerdas, dan Berdaya" (KKN Pedukuhan Dabag 2, Plumbon, Temon)',
    subtitle: {
      id: "Laporan Akhir Kuliah Kerja Nyata di Kulon Progo, DIY",
      en: "Integrated community service final report in Kulon Progo, DIY",
    },
    description: {
      id: "Laporan akhir Kuliah Kerja Nyata (KKN) semester tujuh di Pedukuhan Dabag 2, Kalurahan Plumbon, Kapanewon Temon, Kabupaten Kulon Progo, DIY yang tersimpan di Repositori Digital Universitas 'Aisyiyah Yogyakarta (Digilib UNISA).",
      en: "Final Community Service (KKN) report for Pedukuhan Dabag 2, Plumbon, Temon, Kulon Progo, DIY, archived in the Universitas 'Aisyiyah Yogyakarta Digital Repository (Digilib UNISA).",
    },
    keywords: ["KKN", "Pengabdian", "Dabag 2", "Kulon Progo"],
    year: 2025,
    publicationType: "community",
    journal: "Repositori Digital Universitas 'Aisyiyah Yogyakarta (Digilib UNISA)",
  },

  // ===== Penghargaan (2) =====
  {
    id: 5,
    slug: "semi-finalis-proxocoris-2025",
    category: "award",
    title: "Semi-Finalis Proxocoris International Competition 2025",
    subtitle: {
      id: "Kompetisi teknologi internasional",
      en: "International technology competition",
    },
    description: {
      id: "Menembus babak semi-final ajang Proxocoris International Competition 2025 lewat Healtisin, solusi chatbot triase kesehatan berbasis AI.",
      en: "Reached the semi-final round of Proxocoris International Competition 2025 with Healtisin, an AI-powered healthcare triage chatbot.",
    },
    keywords: ["Kompetisi", "Semi-finalis", "Proxocoris", "Healtisin"],
    year: 2025,
    issuer: "Universitas Klabat",
  },
  {
    id: 6,
    slug: "mahasiswa-berprestasi-2024",
    category: "award",
    title: "Mahasiswa Berprestasi Program Studi Teknologi Informasi 2024",
    subtitle: {
      id: "Penghargaan tingkat program studi",
      en: "Program-level outstanding student award",
    },
    description: {
      id: "Penghargaan Mahasiswa Berprestasi Program Studi Teknologi Informasi Universitas 'Aisyiyah Yogyakarta atas capaian akademik (IPK 3.83/4.00), publikasi, dan proyek teknologi terapan.",
      en: "Outstanding Student award from the Information Technology Program, Universitas 'Aisyiyah Yogyakarta, recognizing GPA 3.83/4.00, publications, and applied software projects.",
    },
    keywords: ["Mawapres", "Prestasi Akademik", "UNISA Yogyakarta"],
    year: 2024,
    issuer: "Universitas 'Aisyiyah Yogyakarta",
  },
];
