export type Bilingual = { id: string; en: string };

export interface Experience {
  id?: number;
  role: Bilingual;
  company: string;
  period: Bilingual;
  duration: Bilingual;
  status: Bilingual;
  location: string;
  workType: Bilingual;
  tasks: Bilingual[];
  learnings: Bilingual[];
  impact: Bilingual[];
}

export const experiences: Experience[] = [
  {
    id: 5,
    role: { id: "Quality Assurance Intern", en: "Quality Assurance Intern" },
    company: "PT Stechoq Robotika Indonesia",
    period: { id: "Agustus 2026 – Sekarang", en: "August 2026 – Present" },
    duration: { id: "Berjalan", en: "Ongoing" },
    status: { id: "Magang", en: "Internship" },
    location: "Sleman, Yogyakarta",
    workType: { id: "Onsite", en: "Onsite" },
    tasks: [
      {
        id: "Menjalankan E2E testing, functional, boundary value, dan regression testing pada aplikasi web serta tablet Manufacturing Execution System (MES) tingkat enterprise.",
        en: "Executed E2E, functional, boundary-value, and regression testing across enterprise Manufacturing Execution System (MES) web and tablet applications.",
      },
      {
        id: "Memverifikasi kontrak REST API, kontrol akses berbasis peran (RBAC/403), serta akurasi rumus dan grafik pada ekspor laporan Excel sebelum rilis.",
        en: "Verified REST API contracts, role-based access control (RBAC/403), and formula/chart accuracy in automated Excel report exports prior to release.",
      },
      {
        id: "Mendokumentasikan bug, melakukan re-testing perbaikan tiket di Jira, dan memberi rekomendasi Go/No-Go sebelum deployment staging maupun produksi.",
        en: "Logged reproducible bug reports, re-tested fixes in Jira, and issued Go/No-Go release verdicts prior to staging and production deployments.",
      },
      {
        id: "Menjadi pembicara sesi Quality Assurance pada Bootcamp STECHOQ × UNU (Pertemuan 08 — Blok QA) untuk membahas praktik verifikasi perangkat lunak.",
        en: "Delivered a Quality Assurance session as speaker at Bootcamp STECHOQ × UNU (Session 08 — QA Block) covering practical pre-release verification workflows.",
      },
    ],
    learnings: [
      {
        id: "Merancang test plan berlapis mencakup UI, kontrak API, keamanan otorisasi (RBAC), dan integritas data laporan.",
        en: "Designing multi-layer test plans spanning UI flows, API contracts, authorization security (RBAC), and report data integrity.",
      },
      {
        id: "Mengelola siklus bug di Jira dari bukti reproduksi sampai re-testing bebas regresi.",
        en: "Managing the full defect lifecycle in Jira from reproducible evidence to regression-free re-testing.",
      },
      {
        id: "Menyampaikan prinsip QA secara praktis dan terstruktur dalam sesi bootcamp.",
        en: "Communicating structured software QA principles clearly in a hands-on bootcamp setting.",
      },
    ],
    impact: [
      {
        id: "Mencegah celah otorisasi RBAC, selisih data laporan, dan regresi UI lolos ke produksi lewat gating Go/No-Go.",
        en: "Prevented RBAC authorization bypasses, report data mismatches, and UI regressions from reaching production through Go/No-Go release gating.",
      },
      {
        id: "Mempercepat perbaikan tim developer berkat bukti reproduksi API dan UI yang rapi di setiap tiket Jira.",
        en: "Accelerated developer turnaround with structured API and UI reproduction evidence attached to every Jira ticket.",
      },
    ],
  },
  {
    id: 1,
    role: {
      id: "Full-Stack Developer Intern (Capstone Project)",
      en: "Full-Stack Developer Intern (Capstone Project)",
    },
    company: "PT Global Data Inspirasi (Datains)",
    period: { id: "Maret 2025 – Januari 2026", en: "March 2025 – January 2026" },
    duration: { id: "11 bulan", en: "11 months" },
    status: { id: "Magang (Capstone Project)", en: "Internship (Capstone Project)" },
    location: "Yogyakarta, Indonesia",
    workType: { id: "Remote", en: "Remote" },
    tasks: [
      {
        id: 'Membangun sistem telekonsultasi medis "ASSRI" berbasis Laravel untuk simulasi praktik klinis jarak jauh mahasiswa kedokteran.',
        en: 'Built "ASSRI", a Laravel-based medical teleconsultation system for medical students to simulate remote clinical practice.',
      },
      {
        id: "Mengintegrasikan AI Agent (n8n) dengan LLM (Gemini, OpenAI, Llama) memakai constraint-based prompting untuk prakonsultasi, screening keluhan pasien, dan penjadwalan konsultasi.",
        en: "Integrated an n8n AI Agent with LLMs (Gemini, OpenAI, Llama) using constraint-based prompting to automate pre-consultation, patient complaint screening, and scheduling.",
      },
    ],
    learnings: [
      {
        id: "Mengintegrasikan AI Agent dan otomasi workflow n8n ke sistem web Laravel.",
        en: "Integrating AI agents and n8n workflow automation into Laravel web systems.",
      },
      {
        id: "Merancang alur percakapan chatbot untuk layanan kesehatan (screening dan penjadwalan).",
        en: "Designing healthcare chatbot flows for patient screening and scheduling.",
      },
      {
        id: "Menerapkan constraint-based prompting agar respons LLM tetap sesuai batas domain medis.",
        en: "Applying constraint-based prompting to keep LLM responses aligned with healthcare boundaries.",
      },
    ],
    impact: [
      {
        id: "Menghadirkan simulasi praktik klinis jarak jauh untuk pembelajaran mahasiswa kedokteran.",
        en: "Enabled remote clinical practice simulations for medical student training.",
      },
      {
        id: "Mengurangi beban administrasi manual lewat otomasi screening awal pasien.",
        en: "Reduced manual administrative workload through automated initial patient screening.",
      },
    ],
  },
  {
    id: 4,
    role: { id: "Freelance Full-Stack Developer", en: "Freelance Full-Stack Developer" },
    company: "SDIT Luqman Al Hakim Sleman",
    period: { id: "Juli 2025 – Agustus 2025", en: "July 2025 – August 2025" },
    duration: { id: "2 bulan", en: "2 months" },
    status: { id: "Freelance", en: "Freelance" },
    location: "Sleman, Yogyakarta",
    workType: { id: "Remote", en: "Remote" },
    tasks: [
      {
        id: "Membangun website profil sekolah berbasis Laravel dengan CMS mandiri berisi 15+ modul administrasi, lalu mengujinya bertahap per modul memakai Extreme Programming (XP).",
        en: "Built a Laravel school profile website with a self-managed CMS covering 15+ administration modules, tested iteratively per module using Extreme Programming (XP).",
      },
    ],
    learnings: [
      {
        id: "Merancang panel admin CMS yang mudah dipakai staf non-teknis.",
        en: "Designing an intuitive CMS admin panel for non-technical staff.",
      },
      {
        id: "Menguji integrasi antarmodul secara bertahap agar fitur tidak saling bentrok.",
        en: "Testing module integrations incrementally to prevent conflicting functionality.",
      },
    ],
    impact: [
      {
        id: "Staf sekolah dapat mengelola konten dan update informasi secara mandiri tanpa coding.",
        en: "Non-technical staff can manage site content and publish school updates independently without coding skills.",
      },
    ],
  },
  {
    id: 3,
    role: { id: "Freelance Full-Stack Developer", en: "Freelance Full-Stack Developer" },
    company: "Life Media (PT Sarana Insan Muda Selaras)",
    period: { id: "Mei 2025 – Juni 2025", en: "May 2025 – June 2025" },
    duration: { id: "2 bulan", en: "2 months" },
    status: { id: "Freelance", en: "Freelance" },
    location: "Yogyakarta, Indonesia",
    workType: { id: "Remote", en: "Remote" },
    tasks: [
      {
        id: "Mengembangkan portal Sistem Penerimaan Murid Baru (SPMB) berbasis Laravel sebagai produk SaaS multi-tenant.",
        en: "Developed a multi-tenant Laravel New Student Admissions (SPMB) SaaS portal.",
      },
      {
        id: "Membangun modul pendaftaran online, CMS terpusat, dan pelaporan otomatis.",
        en: "Built online registration, a centralized CMS, and automated reporting.",
      },
      {
        id: "Menguji setiap pembaruan fitur dengan pendekatan Extreme Programming sebelum rilis ke client.",
        en: "Tested every feature update thoroughly under Extreme Programming before client release.",
      },
    ],
    learnings: [
      {
        id: "Merancang arsitektur SaaS multi-tenant yang bisa dipakai ulang oleh banyak institusi.",
        en: "Architecting reusable multi-tenant SaaS products across multiple institutions.",
      },
      {
        id: "Membangun workflow pelaporan otomatis untuk administrasi pendidikan.",
        en: "Building automated reporting workflows for school administration.",
      },
    ],
    impact: [
      {
        id: "Menghasilkan platform pendaftaran siap pakai untuk berbagai institusi pendidikan.",
        en: "Delivered a ready-to-use admissions platform for educational institutions.",
      },
      {
        id: "Mendigitalkan dan menyederhanakan alur pendaftaran murid baru.",
        en: "Digitized and streamlined the new student admissions process.",
      },
    ],
  },
  {
    id: 2,
    role: { id: "Full-Stack Developer Intern", en: "Full-Stack Developer Intern" },
    company: "RS AMC Muhammadiyah Yogyakarta",
    period: { id: "Oktober 2024 – Januari 2025", en: "October 2024 – January 2025" },
    duration: { id: "4 bulan", en: "4 months" },
    status: { id: "Magang", en: "Internship" },
    location: "Yogyakarta, Indonesia",
    workType: { id: "Onsite", en: "Onsite" },
    tasks: [
      {
        id: "Mengembangkan 3 sistem operasional berbasis CodeIgniter (MCU, Cuti, dan Presensi) untuk digitalisasi administrasi rumah sakit.",
        en: "Developed 3 CodeIgniter operational systems (MCU, Leave, and Attendance) to digitize hospital administration.",
      },
      {
        id: "Mengimplementasikan validasi face capture dan GPS pada sistem presensi pegawai.",
        en: "Implemented face-capture and GPS validation in the staff attendance system.",
      },
      {
        id: 'Merilis aplikasi mobile "SatuAMC" (Flutter) untuk memperluas akses layanan operasional rumah sakit.',
        en: 'Shipped the "SatuAMC" mobile app (Flutter) to bring hospital operations to mobile devices.',
      },
      {
        id: "Menjalankan black-box dan regression testing di setiap iterasi fitur dengan metodologi Extreme Programming (XP).",
        en: "Ran continuous black-box and regression testing at every feature iteration using Extreme Programming (XP).",
      },
    ],
    learnings: [
      {
        id: "Menerapkan validasi biometrik (face capture) dan geolokasi (GPS) pada sistem presensi.",
        en: "Implementing biometric (face capture) and geolocation (GPS) validation in attendance flows.",
      },
      {
        id: "Mengembangkan aplikasi mobile cross-platform dengan Flutter untuk operasional institusi.",
        en: "Building cross-platform Flutter mobile apps for institutional operations.",
      },
      {
        id: "Menerapkan black-box dan regression testing dalam siklus XP untuk mencegah regresi fitur.",
        en: "Applying black-box and regression testing in Extreme Programming cycles to prevent feature regressions.",
      },
    ],
    impact: [
      {
        id: "Sistem Cuti meraih pass rate 100% pada pengujian fungsional (black-box testing).",
        en: "Achieved a 100% pass rate on functional (black-box) testing for the Leave system.",
      },
      {
        id: "Mempercepat alur administrasi rumah sakit yang sebelumnya masih manual.",
        en: "Accelerated hospital administrative workflows that previously relied on manual paperwork.",
      },
    ],
  },
];
