export type ProjectCategory = "web" | "mobile" | "uiux" | "app" | "extension";
export type ProjectType = "internship" | "freelance" | "personal" | "competition" | "academic";
export type RepoAccess = "private-nda" | "internal" | "local-archive" | "preparing";
export type DemoAccess = "preparing" | "private-nda" | "internal";

export interface ProjectScreenshot {
  src: string;
  caption: { id: string; en: string };
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  subcategories: string[];
  type: ProjectType;
  partner: string;
  role: { id: string; en: string };
  period: string;
  status: { id: string; en: string };
  shortDesc: { id: string; en: string };
  overview: { id: string; en: string };
  challenges: { id: string; en: string };
  lessons: { id: string; en: string };
  techStack: string[];
  features: { id: string[]; en: string[] };
  image?: string;
  scrimColor?: string;
  mobileImage?: string;
  detailImage?: string;
  detailMobileImage?: string;
  screenshots?: ProjectScreenshot[];
  demoUrl?: string;
  demoAccess?: DemoAccess;
  repoUrl?: string;
  repoAccess?: RepoAccess;
  referenceUrl?: string;
  referenceLabel?: { id: string; en: string };
}

const baseUrl = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
const projectAsset = (path: string) => `${baseUrl}${path.replace(/^\/+/, "")}`;

export const projects: Project[] = [
  {
    id: 1,
    slug: "assri",
    title: "ASSRI",
    category: "web",
    subcategories: ["Healthcare", "Telemedicine", "Chatbot"],
    type: "internship",
    partner: "PT Global Data Inspirasi (Datains)",
    role: { id: "Full-Stack Developer (Capstone)", en: "Full-Stack Developer (Capstone)" },
    period: "Mar 2025 – Jan 2026",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Sistem telekonsultasi medis untuk simulasi praktik klinis jarak jauh mahasiswa kedokteran, dilengkapi AI agent chatbot screening pasien.",
      en: "A medical teleconsultation system for remote clinical practice simulation, featuring an AI agent chatbot for patient screening.",
    },
    overview: {
      id: "ASSRI dibangun sebagai proyek capstone selama magang di PT Global Data Inspirasi. Sistem ini mensimulasikan konsultasi medis jarak jauh antara pasien simulasi dan mahasiswa kedokteran, lengkap dengan modul penjadwalan dan riwayat konsultasi. AI agent berbasis n8n diintegrasikan sebagai chatbot kesehatan yang menyambut pasien, melakukan screening awal, lalu meneruskan hasilnya ke alur penjadwalan.",
      en: "ASSRI was built as a capstone project during an internship at PT Global Data Inspirasi. The system simulates remote medical consultation between simulated patients and medical students, complete with scheduling and consultation history modules. An n8n-based AI agent is integrated as the first-touch health chatbot, performing initial screening before routing to the scheduling flow.",
    },
    challenges: {
      id: "Tantangan utamanya adalah merancang alur percakapan chatbot yang menangkap keluhan pasien secara terstruktur tanpa terasa kaku, sekaligus menyinkronkan hasil skrining AI ke sistem penjadwalan Laravel secara real-time. Solusinya adalah alur n8n bertahap yang terhubung ke Laravel melalui webhook API.",
      en: "The main challenge was designing a chatbot flow that captured patient complaints in a structured way without feeling robotic, while syncing AI screening results with Laravel scheduling in real time. I solved this with a staged conversational n8n flow connected to Laravel via webhook API.",
    },
    lessons: {
      id: "Merancang AI agent untuk layanan kesehatan menuntut pendekatan yang berpusat pada pengguna, bukan sekadar otomatisasi teknis.",
      en: "Designing AI agents for healthcare requires a human-centered approach, not just technical automation.",
    },
    techStack: ["Laravel", "PHP", "MySQL", "Blade", "Bootstrap", "n8n", "REST API", "Webhook"],
    features: {
      id: [
        "Simulasi telekonsultasi medis jarak jauh",
        "AI chatbot (n8n) untuk screening awal keluhan",
        "Modul penjadwalan konsultasi otomatis",
        "Riwayat & rekam konsultasi pasien",
        "Dashboard admin manajemen mahasiswa & jadwal",
      ],
      en: [
        "Remote medical teleconsultation simulation",
        "AI chatbot (n8n) for initial complaint screening",
        "Automated consultation scheduling module",
        "Patient consultation history & records",
        "Admin dashboard for student & schedule management",
      ],
    },
    image: projectAsset("projects/assri/banner.webp"),
    scrimColor: "#1e85bc",
    mobileImage: projectAsset("projects/assri/card-mobile.webp"),
    repoAccess: "private-nda",
  },
  {
    id: 2,
    slug: "sim-mcu",
    title: "SIM Medical Check-Up (MCU)",
    category: "web",
    subcategories: ["Healthcare", "Hospital Administration"],
    type: "internship",
    partner: "RS AMC Muhammadiyah Yogyakarta",
    role: { id: "Full-Stack Developer Intern", en: "Full-Stack Developer Intern" },
    period: "Okt 2024 – Jan 2025",
    status: { id: "Internal (Private Client)", en: "Internal (Private Client)" },
    shortDesc: {
      id: "Sistem web Medical Check-Up 4 stasiun (Meja 1–4) untuk RS AMC Muhammadiyah dengan ekspor laporan DomPDF.",
      en: "A four-station Medical Check-Up web system (Meja 1–4) for RS AMC Muhammadiyah with DomPDF report generation.",
    },
    overview: {
      id: "Sistem MCU AMC mendigitalisasi alur pemeriksaan kesehatan rumah sakit ke dalam 4 stasiun kerja terhubung (Meja 1–4) berbasis CodeIgniter 3 dan MySQL. Staf registrasi, perawat skrining, dokter spesialis, hingga tim pelaporan berbagi satu skema data untuk mencetak sertifikat MCU resmi via DomPDF.",
      en: "Sistem MCU AMC digitizes hospital check-up operations across four connected workstations (Meja 1–4) built with CodeIgniter 3 and MySQL. Intake staff, screening nurses, specialist doctors, and reporting teams share one schema to output standardized MCU PDF certificates via DomPDF.",
    },
    challenges: {
      id: "Memetakan alur kerja fisik 4 stasiun serta format paket pemeriksaan korporat ke struktur database dan template cetak PDF yang akurat. Diselesaikan dengan pemisahan controller/model per meja (`Meja1`–`Meja4`) dan template DomPDF khusus per paket.",
      en: "Mapping the four-station physical workflow and corporate exam package formats into one database schema and exact PDF layouts. Solved through dedicated per-station controllers/models (`Meja1`–`Meja4`) and package-specific DomPDF templates.",
    },
    lessons: {
      id: "Digitalisasi proses klinis menuntut pemisahan alur per stasiun yang jelas serta kehati-hatian tinggi terhadap kerahasiaan data medis dan dump SQL.",
      en: "Digitizing clinical workflows requires clear station boundaries plus strict handling of sensitive medical records and SQL dumps.",
    },
    techStack: ["CodeIgniter 3", "PHP", "MySQL", "DomPDF", "Bootstrap"],
    features: {
      id: [
        "Alur 4 stasiun terintegrasi (Meja 1 registrasi & label hingga Meja 4 cetak laporan)",
        "Modul dokter spesialis: Umum, Gigi, Jantung, Mata, dan Antigen PDF",
        "Template laporan DomPDF per paket korporat (A1, BNI, C1/C2 Flexi, D)",
        "Autentikasi staf internal dengan routing controller berbasis sesi",
      ],
      en: [
        "Four-station workflow (Meja 1 intake & labels through Meja 4 report printing)",
        "Specialist modules: General, Dental, Cardiology, Ophthalmology, and Antigen PDF",
        "Corporate package DomPDF templates (A1, BNI, C1/C2 Flexi, D)",
        "Internal staff authentication with session-based controller routing",
      ],
    },
    image: projectAsset("projects/sim-mcu/banner.webp"),
    scrimColor: "#27166a",
    mobileImage: projectAsset("projects/sim-mcu/card-mobile.webp"),
    detailImage: projectAsset("projects/sim-mcu/detail-web.webp"),
    detailMobileImage: projectAsset("projects/sim-mcu/detail-mobile.webp"),
    repoAccess: "private-nda",
  },
  {
    id: 3,
    slug: "sim-cuti",
    title: "SIM Cuti Pegawai",
    category: "web",
    subcategories: ["Business", "HR Management"],
    type: "internship",
    partner: "RS AMC Muhammadiyah Yogyakarta",
    role: { id: "Full-Stack Developer Intern", en: "Full-Stack Developer Intern" },
    period: "Okt 2024 – Jan 2025",
    status: { id: "Internal (Private Client)", en: "Internal (Private Client)" },
    shortDesc: {
      id: "Portal pengajuan cuti pegawai multi-role RS AMC Muhammadiyah dengan approval Kains/HR dan surat DomPDF (100% lulus black-box).",
      en: "A multi-role RS AMC Muhammadiyah employee leave portal with Kains/HR approvals and DomPDF letters (100% black-box pass rate).",
    },
    overview: {
      id: "SIM Cuti Pegawai menggantikan formulir kertas menjadi portal CodeIgniter 3 dan AdminLTE yang terintegrasi untuk RS AMC Muhammadiyah. Pegawai mengajukan cuti secara online, kepala instalasi (Kains) meninjau jadwal unit, HR/admin memfinalisasi saldo Sisa Cuti, dan DomPDF mencetak surat cuti resmi.",
      en: "SIM Cuti Pegawai replaces paper leave slips with a CodeIgniter 3 and AdminLTE portal tailored to RS AMC Muhammadiyah. Employees (Pegawai) submit requests online, unit heads (Kains) review coverage, HR/admins update remaining balances (Sisa Cuti), and DomPDF outputs official leave letters.",
    },
    challenges: {
      id: "Menyelaraskan alur persetujuan berjenjang dengan hierarki peran rumah sakit (`Pegawai`, `Kains`, `Admin`, `Super Admin`) tanpa memperumit tampilan. Diselesaikan dengan controller serta view terpisah per peran dan perhitungan saldo otomatis.",
      en: "Aligning tiered approvals with the hospital role hierarchy (`Pegawai`, `Kains`, `Admin`, `Super Admin`) while keeping the UI clear. Solved using role-scoped controllers/views and automated leave-balance calculations.",
    },
    lessons: {
      id: "Alur approval berjenjang membutuhkan pengujian fungsional menyeluruh dan dokumentasi skema yang konsisten bagi tim IT penerima handover.",
      en: "Tiered approval systems require thorough functional testing and clean schema documentation for the receiving hospital IT team.",
    },
    techStack: ["CodeIgniter 3", "PHP", "MySQL", "AdminLTE", "DomPDF", "SweetAlert"],
    features: {
      id: [
        "Dashboard terpisah per peran (Pegawai, Kains, Admin, Super Admin)",
        "Alur pengajuan, review Kains, persetujuan HR, dan pembaruan Sisa Cuti otomatis",
        "Lampiran dokumen pendukung (Upload) dan cetak surat cuti resmi via DomPDF",
        "100% pass rate pada pengujian fungsional (black-box)",
      ],
      en: [
        "Role-scoped dashboards (Pegawai, Kains, Admin, Super Admin)",
        "Request submission, Kains review, HR approval, and automated Sisa Cuti updates",
        "Supporting document uploads and official DomPDF leave letters",
        "100% pass rate on black-box functional testing",
      ],
    },
    image: projectAsset("projects/sim-cuti/banner.webp"),
    scrimColor: "#27166a",
    mobileImage: projectAsset("projects/sim-cuti/card-mobile.webp"),
    detailImage: projectAsset("projects/sim-cuti/detail-web.webp"),
    detailMobileImage: projectAsset("projects/sim-cuti/detail-mobile.webp"),
    repoAccess: "private-nda",
  },
  {
    id: 4,
    slug: "sim-presensi",
    title: "SIM Presensi Pegawai",
    category: "web",
    subcategories: ["Business", "HR Management", "Biometric"],
    type: "internship",
    partner: "RS AMC Muhammadiyah Yogyakarta",
    role: { id: "Full-Stack Developer Intern", en: "Full-Stack Developer Intern" },
    period: "Okt 2024 – Jan 2025",
    status: { id: "Internal (Private Client)", en: "Internal (Private Client)" },
    shortDesc: {
      id: "Scaffold klien presensi lintas platform RS AMC Muhammadiyah berbasis Ionic React 8, Capacitor 6, TypeScript, dan Vite.",
      en: "A cross-platform RS AMC Muhammadiyah attendance client scaffold built with Ionic React 8, Capacitor 6, TypeScript, and Vite.",
    },
    overview: {
      id: "Repositori SIM Presensi Pegawai menyimpan fondasi aplikasi presensi lintas platform (web & mobile) untuk handover tim IT RS AMC Muhammadiyah. Dibangun dengan Ionic React 8, Capacitor 6, dan TypeScript, lengkap dengan konfigurasi pengujian Vitest, Cypress, dan ESLint.",
      en: "The SIM Presensi Pegawai repository holds the cross-platform attendance client scaffold (web & mobile) prepared for RS AMC Muhammadiyah IT handover. It pairs Ionic React 8, Capacitor 6, and TypeScript with preconfigured Vitest, Cypress, and ESLint tooling.",
    },
    challenges: {
      id: "Menyiapkan basis proyek lintas platform yang rapi agar tim IT rumah sakit dapat menambahkan modul presensi tanpa bergantung pada banyak repository terpisah. Saat ini repositori berada pada tahap scaffold awal (`v0.1.0` pre-release) sebelum integrasi API, kamera, dan GPS.",
      en: "Establishing a clean cross-platform starter so the hospital IT team can extend attendance features from one codebase. This repository currently sits at the initial scaffold stage (`v0.1.0` pre-release) ahead of backend API, camera, and GPS integration.",
    },
    lessons: {
      id: "Menyatakan batas kematangan repositori secara jujur saat handover menghemat waktu tim IT dalam merencanakan jadwal pengembangan lanjutan.",
      en: "Documenting actual repository maturity honestly during handover helps the receiving IT team plan follow-up sprints accurately.",
    },
    techStack: ["Ionic React", "Capacitor", "React", "TypeScript", "Vite", "Vitest", "Cypress"],
    features: {
      id: [
        "Shell navigasi tiga tab Ionic React 8 siap dikembangkan (Tab1–Tab3)",
        "Jembatan native Capacitor 6 (app, haptics, keyboard, status-bar)",
        "Harness pengujian unit (Vitest) dan E2E (Cypress) serta ESLint siap pakai",
        "Dokumentasi handover internal (`SECURITY.md`, `CHANGELOG.md`, `v0.1.0` pre-release)",
      ],
      en: [
        "Three-tab Ionic React 8 navigation shell ready for extension (Tab1–Tab3)",
        "Capacitor 6 native bridge (app, haptics, keyboard, status-bar)",
        "Preconfigured Vitest unit testing, Cypress E2E harness, and ESLint",
        "Internal handover docs (`SECURITY.md`, `CHANGELOG.md`, `v0.1.0` pre-release)",
      ],
    },
    image: projectAsset("projects/sim-presensi/banner.webp"),
    scrimColor: "#27166a",
    mobileImage: projectAsset("projects/sim-presensi/card-mobile.webp"),
    detailImage: projectAsset("projects/sim-presensi/detail-web.webp"),
    detailMobileImage: projectAsset("projects/sim-presensi/detail-mobile.webp"),
    repoAccess: "private-nda",
  },
  {
    id: 5,
    slug: "healtisin",
    title: "Healtisin",
    category: "web",
    subcategories: ["Healthcare", "AI Chatbot"],
    type: "competition",
    partner: "PROXOCORIS International Competition 2025",
    role: { id: "AI / Full-Stack Developer", en: "AI / Full-Stack Developer" },
    period: "2025",
    status: { id: "Archived (Pasca-Kompetisi)", en: "Archived (Post-Competition)" },
    shortDesc: {
      id: "Chatbot kesehatan berbasis AI untuk skrining awal keluhan; Top 10 Semi-Finalis Web Development Proxocoris International 2025.",
      en: "An AI-powered health chatbot for initial complaint screening; Top 10 Semifinalist in Web Development at Proxocoris International 2025.",
    },
    overview: {
      id: "Healtisin dikembangkan sebagai proyek kompetisi internasional yang mengangkat isu akses layanan kesehatan awal. Chatbot memanfaatkan model NLP untuk memahami keluhan pengguna dalam bahasa natural, mengklasifikasikan tingkat urgensi, dan memberikan rekomendasi tindak lanjut.",
      en: "Healtisin was developed as an international competition project addressing early-stage healthcare access. The chatbot uses NLP to understand user complaints in natural language, classify urgency, and provide follow-up recommendations.",
    },
    challenges: {
      id: "Melatih model NLP agar memahami variasi bahasa sehari-hari pengguna Indonesia yang sering tidak baku. Tim memperkaya dataset dengan frasa informal dan melakukan fine-tuning model Hugging Face.",
      en: "Training the NLP model to understand informal, everyday Indonesian language. The team enriched the dataset with informal phrases and fine-tuned a Hugging Face model.",
    },
    lessons: {
      id: "Iterasi cepat dalam pengembangan produk AI di bawah tekanan waktu, dan cara menyampaikan solusi teknis kepada juri non-teknis.",
      en: "Rapid iteration in AI product development under time pressure, and communicating technical solutions to non-technical judges.",
    },
    techStack: [
      "Laravel",
      "PHP",
      "MySQL",
      "Blade",
      "Midtrans",
      "Python",
      "NLP",
      "Hugging Face",
      "Flask",
    ],
    features: {
      id: [
        "Chatbot skrining keluhan kesehatan berbasis NLP",
        "Klasifikasi tingkat urgensi keluhan",
        "Rekomendasi tindak lanjut & rujukan fasilitas kesehatan",
        "Riwayat percakapan pengguna",
        "Integrasi checkout Midtrans pada versi web Laravel",
      ],
      en: [
        "NLP-based health complaint screening chatbot",
        "Complaint urgency classification",
        "Follow-up & healthcare facility referral recommendations",
        "User conversation history",
        "Midtrans checkout integration on the Laravel web build",
      ],
    },
    image: projectAsset("projects/healtisin/banner.webp"),
    scrimColor: "#4cbdc5",
    mobileImage: projectAsset("projects/healtisin/card-mobile.webp"),
    repoAccess: "preparing",
    referenceUrl: projectAsset("certificates/proxocoris-2025/proxocoris-2025.pdf"),
    referenceLabel: {
      id: "Lihat Sertifikat (PDF)",
      en: "View Certificate (PDF)",
    },
  },
  {
    id: 6,
    slug: "spmb",
    title: "SPMB (Sistem Penerimaan Murid Baru)",
    category: "web",
    subcategories: ["Business", "Education"],
    type: "freelance",
    partner: "Life Media (PT Sarana Insan Muda Selaras)",
    role: { id: "Freelance Full-Stack Developer", en: "Freelance Full-Stack Developer" },
    period: "Mei 2025 – Juni 2025",
    status: { id: "Internal (Private Client)", en: "Internal (Private Client)" },
    shortDesc: {
      id: "Portal penerimaan murid baru berbasis Laravel 12 dengan autentikasi dua guard, CRUD data siswa, dan alur pendaftaran tiga tahap.",
      en: "A Laravel 12 student admissions portal with dual-guard authentication, student account CRUD, and a three-step enrollment flow.",
    },
    overview: {
      id: "SPMB (Sistem Penerimaan Murid Baru) adalah aplikasi web internal berbasis Laravel 12 dan MySQL untuk mengelola proses penerimaan siswa. Sistem memisahkan sesi admin (`web`) dan calon siswa (`siswa`), sehingga petugas dapat mengelola akun pendaftar sementara siswa melengkapi biodata, jalur seleksi, serta berkas melalui alur pendaftaran tiga tahap.",
      en: "SPMB (Sistem Penerimaan Murid Baru) is an internal Laravel 12 and MySQL web application built for student admissions administration. It isolates staff (`web`) and applicant (`siswa`) sessions, letting admins manage student accounts while applicants complete biodata, track selection, and document uploads across three sequential steps.",
    },
    challenges: {
      id: "Tantangan utamanya adalah memisahkan akses admin dan calon siswa dalam satu aplikasi Laravel tanpa mencampur tabel maupun sesi login. Diselesaikan melalui dual-guard `config/auth.php` (`web` untuk `users` dan `siswa` berbasis NIK untuk `students`), serta inisialisasi otomatis record `DetailSiswa` berstatus `draft` saat siswa pertama kali masuk.",
      en: "The main challenge was separating administrator and applicant access inside one Laravel app without mixing user tables or session state. Solved via dual session guards in `config/auth.php` (`web` for `users` and NIK-based `siswa` for `students`), plus automatic creation of a `draft` `DetailSiswa` record on first applicant login.",
    },
    lessons: {
      id: "Validasi skema, pemisahan guard autentikasi, dan penyimpanan berkas identitas sejak awal sangat penting karena data pendaftaran memuat informasi pribadi sensitif (NIK, NISN, dan Kartu Keluarga).",
      en: "Schema validation, isolated auth guards, and protected document storage matter from day one because admissions records carry sensitive personal data (NIK, NISN, and Family Cards).",
    },
    techStack: ["Laravel 12", "PHP", "MySQL", "Blade", "Bootstrap 5", "Vite"],
    features: {
      id: [
        "Autentikasi dua guard terpisah (`web` admin dan `siswa` berbasis NIK)",
        "CRUD akun siswa pada dashboard admin (`nisn`, `nik`, `email`, reset password opsional)",
        "Alur pendaftaran siswa 3 tahap (`step1`–`step3`) dengan 4 jalur seleksi (Afirmasi, Prestasi, Domisili, Mutasi)",
        "Unggah & validasi berkas `bukti_kk` serta `dokumen_pendukung` (PDF/JPG/JPEG, maks. 2 MB)",
        "Skema status pendaftaran terstruktur (`draft`, `submitted`, `verified`, `rejected`)",
      ],
      en: [
        "Separate dual-guard authentication (`web` admin and NIK-based `siswa` applicant)",
        "Admin student account CRUD (`nisn`, `nik`, `email`, and optional password reset)",
        "Three-step enrollment workflow (`step1`–`step3`) across 4 tracks (Afirmasi, Prestasi, Domisili, Mutasi)",
        "Upload and validation for `bukti_kk` and `dokumen_pendukung` (PDF/JPG/JPEG, max 2 MB)",
        "Structured enrollment status lifecycle (`draft`, `submitted`, `verified`, `rejected`)",
      ],
    },
    image: projectAsset("projects/spmb/banner.webp"),
    scrimColor: "#061818",
    mobileImage: projectAsset("projects/spmb/card-mobile.webp"),
    detailImage: projectAsset("projects/spmb/detail-web.webp"),
    detailMobileImage: projectAsset("projects/spmb/detail-mobile.webp"),
    repoAccess: "private-nda",
  },
  {
    id: 7,
    slug: "sdit-luqman",
    title: "Website Profil SDIT Luqman Al Hakim",
    category: "web",
    subcategories: ["Business", "Education"],
    type: "freelance",
    partner: "SDIT Luqman Al Hakim Sleman",
    role: { id: "Freelance Full-Stack Developer", en: "Freelance Full-Stack Developer" },
    period: "Jul 2025 – Agu 2025",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Website profil sekolah dan CMS modular berbasis Laravel 12 untuk staf nonteknis SDIT Luqman Al Hakim Sleman.",
      en: "A Laravel 12 school profile portal and modular CMS built for non-technical staff at SDIT Luqman Al Hakim Sleman.",
    },
    overview: {
      id: "Platform web resmi SDIT Luqman Al Hakim Sleman yang menyajikan identitas sekolah, kurikulum, indikator kelulusan, direktori guru, artikel, galeri, dan alumni, dengan tautan langsung ke portal PSB terpisah (psb.luqmanalhakim.sch.id). Panel `/adminpanel` memuat 15 modul CMS kustom dan dashboard (19 model Eloquent, 46 migrasi) untuk pembaruan konten mandiri.",
      en: "The official web portal covers school profile pages, curriculum, graduation indicators, teacher directory, articles, gallery, and alumni, linked to the separate PSB admissions site (psb.luqmanalhakim.sch.id). Its `/adminpanel` dashboard groups 15 custom CMS modules (19 Eloquent models, 46 migrations) for self-service publishing.",
    },
    challenges: {
      id: "Merancang antarmuka CMS yang mudah dioperasikan staf nonteknis tanpa bergantung pada editor rich-text pihak ketiga yang berat. Form pengelolaan disederhanakan memakai kontrol Bootstrap 5 standar, validasi inline, toggle aktif/nonaktif, dan preview gambar sampul langsung di browser.",
      en: "Keeping the CMS approachable for non-technical staff without relying on heavy third-party rich-text editors. Every form uses plain Bootstrap 5 controls, inline validation, active/inactive toggles, and live client-side cover image previews.",
    },
    lessons: {
      id: "Arsitektur form yang sederhana, validasi yang jelas, dan alur publikasi yang konsisten lebih menentukan adopsi CMS oleh tim sekolah daripada tumpukan fitur yang rumit.",
      en: "Clear forms, direct validation feedback, and a consistent publishing flow drive daily CMS adoption far more than complex editor features.",
    },
    techStack: ["Laravel 12", "PHP", "MySQL", "Bootstrap 5", "Blade", "Vite", "Tailwind CSS"],
    features: {
      id: [
        "15 modul CMS kustom dan dashboard terproteksi sesi di /adminpanel",
        "Halaman kurikulum, indikator kelulusan berkategori, dan direktori guru-karyawan",
        "Manajemen artikel dengan preview gambar sampul, embed YouTube, dan jadwal tayang",
        "Kotak masuk kontak dengan balasan email langsung (ContactReplyMail) dan koordinat peta",
        "Widget popup WhatsApp, pengaturan header/footer, serta tautan eksternal PSB",
      ],
      en: [
        "15 custom CMS modules and session-protected dashboard under /adminpanel",
        "Curriculum pages, categorized graduation indicators, and teacher-staff directory",
        "Article management with live cover previews, YouTube embeds, and publish scheduling",
        "Contact inbox with direct email replies (ContactReplyMail) and map coordinates",
        "Configurable WhatsApp popup widget, header/footer settings, and external PSB link",
      ],
    },
    image: projectAsset("projects/sdit-luqman/banner.webp"),
    scrimColor: "#00522b",
    mobileImage: projectAsset("projects/sdit-luqman/card-mobile.webp"),
    detailImage: projectAsset("projects/sdit-luqman/detail-web.webp"),
    detailMobileImage: projectAsset("projects/sdit-luqman/detail-mobile.webp"),
    screenshots: [
      {
        src: projectAsset("projects/sdit-luqman/screen-home.webp"),
        caption: {
          id: "Beranda utama luqmanalhakim.sch.id — hero, navigasi, dan tombol Daftar Segera",
          en: "Live homepage at luqmanalhakim.sch.id — hero, navigation, and admissions CTA",
        },
      },
      {
        src: projectAsset("projects/sdit-luqman/screen-kurikulum.webp"),
        caption: {
          id: "Halaman Kurikulum Terpadu SDIT Luqman Al Hakim",
          en: "Integrated curriculum page for SDIT Luqman Al Hakim",
        },
      },
      {
        src: projectAsset("projects/sdit-luqman/screen-artikel.webp"),
        caption: {
          id: "Halaman Artikel Sekolah dengan pencarian dan grid berita terbaru",
          en: "School articles page with search bar and latest news grid",
        },
      },
    ],
    demoUrl: "https://www.luqmanalhakim.sch.id/",
    repoAccess: "private-nda",
  },
  {
    id: 8,
    slug: "jogjacare",
    title: "JogjaCare",
    category: "web",
    subcategories: ["Healthcare", "Tourism"],
    type: "academic",
    partner: "Case-Based Learning Kuliah",
    role: { id: "Full-Stack Developer", en: "Full-Stack Developer" },
    period: "2024/2025",
    status: { id: "Archived", en: "Archived" },
    shortDesc: {
      id: "Platform health-tourism yang menghubungkan wisatawan dengan layanan kesehatan di Yogyakarta.",
      en: "A health-tourism platform connecting travelers with healthcare services in Yogyakarta.",
    },
    overview: {
      id: "JogjaCare mengeksplorasi konsep health-tourism, di mana wisatawan dapat mencari dan memesan layanan kesehatan (klinik, MCU wisata, konsultasi) yang terintegrasi dengan informasi destinasi wisata.",
      en: "JogjaCare explores the health-tourism concept, letting tourists discover and book healthcare services (clinics, tourist MCUs, consultations) alongside destination information.",
    },
    challenges: {
      id: "Menyatukan dua domain berbeda, yaitu layanan kesehatan dan pariwisata, dalam satu pengalaman pengguna yang koheren. Tim merancang arsitektur informasi yang memisahkan namun tetap menghubungkan keduanya.",
      en: "Merging two distinct domains, healthcare and tourism, into one coherent user experience. The team designed an information architecture that kept them distinct yet seamlessly connected.",
    },
    lessons: {
      id: "Menggabungkan dua domain berbeda menuntut arsitektur informasi yang jelas serta riset kebutuhan pengguna yang matang.",
      en: "Bridging two distinct domains requires clear information architecture and thorough user research.",
    },
    techStack: ["Laravel", "PHP", "MySQL", "Bootstrap", "Google Maps API"],
    features: {
      id: [
        "Direktori layanan kesehatan untuk wisatawan",
        "Pemesanan konsultasi/MCU wisata",
        "Integrasi informasi destinasi wisata Yogyakarta",
        "Peta lokasi fasilitas kesehatan",
        "Ulasan & rating layanan",
      ],
      en: [
        "Healthcare service directory for tourists",
        "Tourist consultation/MCU booking",
        "Yogyakarta destination info integration",
        "Healthcare facility location map",
        "Service reviews & ratings",
      ],
    },
    image: projectAsset("projects/jogjacare/banner.webp"),
    scrimColor: "#70a5cc",
    mobileImage: projectAsset("projects/jogjacare/card-mobile.webp"),
    repoAccess: "preparing",
  },
  {
    id: 9,
    slug: "tokopedia-scraper",
    title: "Scraper Produk Tokopedia",
    category: "web",
    subcategories: ["E-commerce", "Automation"],
    type: "academic",
    partner: "-",
    role: { id: "Developer", en: "Developer" },
    period: "2024/2025",
    status: { id: "Archived", en: "Archived" },
    shortDesc: {
      id: "Alat web scraping untuk mengumpulkan data produk Tokopedia guna keperluan analisis.",
      en: "A web scraping tool for extracting Tokopedia product data for analysis.",
    },
    overview: {
      id: "Proyek ini mengumpulkan data produk (nama, harga, rating, jumlah terjual) dari Tokopedia secara otomatis. Antarmuka React.js digunakan untuk memantau progres scraping dan menampilkan hasilnya secara terstruktur.",
      en: "This project automatically collects product data (name, price, rating, units sold) from Tokopedia, using a React.js interface to monitor scraping progress and display structured results.",
    },
    challenges: {
      id: "Menangani rendering JavaScript dinamis dan mekanisme anti-scraping pada halaman Tokopedia. Saya menggunakan headless browser dengan jeda permintaan (rate-limiting) yang wajar.",
      en: "Handling Tokopedia's dynamic JavaScript rendering and anti-scraping checks. I used a headless browser with reasonable request delays and rate-limiting.",
    },
    lessons: {
      id: "Memahami teknik web scraping modern untuk halaman dinamis, sekaligus batasan teknis dan etika pengumpulan data.",
      en: "Learned modern dynamic-page scraping techniques alongside technical limits and data collection ethics.",
    },
    techStack: ["React.js", "Node.js", "Playwright", "MongoDB", "Express.js"],
    features: {
      id: [
        "Scraping data produk (nama, harga, rating, terjual)",
        "Dashboard monitoring progres scraping",
        "Penyimpanan data terstruktur ke database",
        "Export data (CSV/JSON)",
        "Filter & pencarian data produk",
      ],
      en: [
        "Product data scraping (name, price, rating, sold)",
        "Scraping progress monitoring dashboard",
        "Structured database storage",
        "Data export (CSV/JSON)",
        "Product data filter & search",
      ],
    },
    repoAccess: "local-archive",
  },
  {
    id: 10,
    slug: "dashboard-prediksi-tokopedia",
    title: "Dashboard Prediksi Penjualan Tokopedia",
    category: "web",
    subcategories: ["Business", "E-commerce", "Data Science"],
    type: "academic",
    partner: "-",
    role: { id: "Data Scientist / Developer", en: "Data Scientist / Developer" },
    period: "2024/2025",
    status: { id: "Archived", en: "Archived" },
    shortDesc: {
      id: "Dashboard interaktif prediksi tren penjualan produk Tokopedia berbasis Ridge Regression.",
      en: "An interactive dashboard predicting Tokopedia sales trends using Ridge Regression.",
    },
    overview: {
      id: "Dashboard ini memvisualisasikan prediksi penjualan dari data historis Tokopedia dan memakai Ridge Regression untuk mendeteksi produk berpotensi tinggi melalui grafik interaktif Flask.",
      en: "This dashboard visualizes sales forecasts from historical Tokopedia data using Ridge Regression to spot high-potential products through interactive Flask charts.",
    },
    challenges: {
      id: "Menangani data historis yang tidak konsisten (missing value dan outlier). Saya melakukan data cleaning ekstensif serta tuning regularisasi Ridge Regression.",
      en: "Handling inconsistent historical data (missing values and outliers). I performed extensive data cleaning and tuned Ridge Regression regularization.",
    },
    lessons: {
      id: "Kualitas pra-pemrosesan data dan pemilihan model regresi sangat menentukan akurasi pada data e-commerce yang penuh noise.",
      en: "Thorough preprocessing and selecting the right regression model heavily impact accuracy on noisy e-commerce data.",
    },
    techStack: ["Python", "Flask", "scikit-learn", "Pandas", "Plotly", "Ridge Regression"],
    features: {
      id: [
        "Prediksi tren penjualan berbasis Ridge Regression",
        "Visualisasi grafik interaktif",
        "Deteksi produk berpotensi tinggi",
        "Filter data berdasarkan kategori",
        "Export hasil prediksi",
      ],
      en: [
        "Ridge Regression-based sales trend prediction",
        "Interactive chart visualization",
        "High-potential product detection",
        "Category-based data filter",
        "Prediction result export",
      ],
    },
    repoUrl: "https://github.com/MasterPandaa/Tokprice-Predictor",
  },
  {
    id: 11,
    slug: "yahoo-finance-dashboard",
    title: "Dashboard Analitik Yahoo Finance",
    category: "web",
    subcategories: ["FinTech", "Business", "Data Visualization"],
    type: "personal",
    partner: "-",
    role: { id: "Developer", en: "Developer" },
    period: "2025",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Dashboard analitik saham real-time berbasis Yahoo Finance.",
      en: "A real-time stock analytics dashboard powered by Yahoo Finance.",
    },
    overview: {
      id: "Dashboard personal yang menarik data harga saham dari Yahoo Finance API dan menampilkannya sebagai candlestick chart lengkap dengan indikator teknikal di React.js.",
      en: "A personal dashboard pulling stock prices from the Yahoo Finance API and rendering candlestick charts with technical indicators in React.js.",
    },
    challenges: {
      id: "Menjaga pembaruan data real-time tetap ringan saat menampilkan banyak titik data historis. Saya menerapkan pagination fetching dan memoization grafik.",
      en: "Keeping real-time updates smooth when rendering large historical datasets. I applied paginated fetching and chart memoization.",
    },
    lessons: {
      id: "Mengolah data time-series dan visualisasi finansial sekaligus mengoptimalkan performa React untuk volume data besar.",
      en: "Working with time-series data and financial visualization while optimizing React performance for large datasets.",
    },
    techStack: ["React.js", "Recharts", "Yahoo Finance API", "Node.js", "Express.js"],
    features: {
      id: [
        "Grafik candlestick harga saham real-time",
        "Indikator teknikal sederhana (moving average)",
        "Pencarian & perbandingan multi-saham",
        "Riwayat data harga historis",
        "Antarmuka dashboard responsif",
      ],
      en: [
        "Real-time candlestick stock charts",
        "Simple technical indicators (moving average)",
        "Multi-stock search & comparison",
        "Historical price data",
        "Responsive dashboard UI",
      ],
    },
    repoAccess: "local-archive",
  },
  {
    id: 12,
    slug: "preeklamsia-prediction",
    title: "Sistem Prediksi Preeklamsia & Eklamsia",
    category: "web",
    subcategories: ["Healthcare", "Medical", "Machine Learning"],
    type: "academic",
    partner: "Penelitian BIMA (Kemdiktisaintek) × UNISA Yogyakarta",
    role: {
      id: "Anggota Tim Riset & Full-Stack Developer",
      en: "Research Team Member & Full-Stack Developer",
    },
    period: "2024/2025",
    status: { id: "Archived", en: "Archived" },
    shortDesc: {
      id: "Sistem Django prediksi risiko preeklamsia-eklamsia ibu hamil berbasis Random Forest dan SHAP (bagian dari penelitian BIMA).",
      en: "A Django system predicting maternal preeclampsia-eclampsia risk using Random Forest and SHAP (part of BIMA research).",
    },
    overview: {
      id: "Dikembangkan dalam penelitian BIMA pemerintah bersama tim Universitas 'Aisyiyah Yogyakarta untuk mendukung deteksi dini risiko preeklamsia dan eklamsia dari 5.757 data rekam medis puskesmas di DIY (12 variabel klinis). Saya ikut membangun sistem web Django dan alur data pada riset ini; dataset dan hasil pemodelannya kemudian dipakai untuk skripsi rekan tim (Miftahur Rizqy) dan dipublikasikan di JIPI Vol. 11 No. 3, September 2026.",
      en: "Developed under a government-funded BIMA research grant with the Universitas 'Aisyiyah Yogyakarta team to support early preeclampsia-eclampsia screening using 5,757 medical records across DIY community health centers (12 clinical variables). I contributed to the Django web system and data pipeline; the dataset and modeling were subsequently used in teammate Miftahur Rizqy's thesis and published in JIPI Vol. 11 No. 3, September 2026.",
    },
    challenges: {
      id: "Dataset medis sensitif dan tidak seimbang (kasus positif jauh lebih sedikit). Model Random Forest dipadukan dengan interpretasi SHAP agar tenaga medis memahami faktor risiko dominan seperti BMI, berat badan, dan usia ibu.",
      en: "Medical data was sensitive and class-imbalanced. Random Forest was paired with SHAP interpretability so health workers can inspect dominant risk factors such as BMI, body weight, and maternal age.",
    },
    lessons: {
      id: "Pada domain klinis, keterbacaan hasil prediksi (interpretability) sama pentingnya dengan skor evaluasi model.",
      en: "In clinical ML, model interpretability matters as much as predictive accuracy.",
    },
    techStack: [
      "Django",
      "Python",
      "scikit-learn",
      "Random Forest",
      "SHAP",
      "PostgreSQL",
      "Bootstrap",
    ],
    features: {
      id: [
        "Input data klinis pasien (12 variabel)",
        "Prediksi skor risiko preeklamsia berbasis Random Forest",
        "Interpretasi faktor risiko dominan dengan SHAP",
        "Riwayat prediksi per pasien",
        "Dashboard untuk tenaga medis",
      ],
      en: [
        "Patient clinical data input (12 variables)",
        "Random Forest preeclampsia risk prediction",
        "Dominant risk factor interpretation with SHAP",
        "Per-patient prediction history",
        "Medical staff dashboard",
      ],
    },
    repoAccess: "local-archive",
    referenceUrl: "https://jurnal.stkippgritulungagung.ac.id/index.php/jipi/article/view/9796",
    referenceLabel: {
      id: "Baca Jurnal Referensi (JIPI)",
      en: "Read Reference Paper (JIPI)",
    },
  },
  {
    id: 13,
    slug: "sentiment-playstore",
    title: "Dashboard Analitik Sentimen Playstore",
    category: "web",
    subcategories: ["Business", "NLP", "Data Science"],
    type: "personal",
    partner: "-",
    role: { id: "Data Scientist / Developer", en: "Data Scientist / Developer" },
    period: "2025",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Dashboard analisis sentimen ulasan Playstore: studi kasus Gojek (Random Forest) & Spotify (Bi-LSTM).",
      en: "Playstore review sentiment analysis dashboard: Gojek (Random Forest) & Spotify (Bi-LSTM) case studies.",
    },
    overview: {
      id: "Dashboard ini menganalisis ribuan ulasan Gojek dan Spotify serta mengklasifikasikan sentimen positif, negatif, dan netral. Dua model diuji: Random Forest untuk klasifikasi teks klasik dan Bi-LSTM untuk menangkap konteks sekuensial.",
      en: "This dashboard analyzes thousands of Gojek and Spotify reviews, classifying positive, negative, and neutral sentiment across two models: Random Forest for classical text classification and Bi-LSTM for sequential context.",
    },
    challenges: {
      id: "Membersihkan teks ulasan yang penuh singkatan, typo, dan bahasa gaul. Saya membangun pipeline preprocessing khusus mencakup normalisasi kata dan stemming Bahasa Indonesia.",
      en: "Cleaning review text packed with abbreviations, typos, and slang. I built a custom preprocessing pipeline for text normalization and Indonesian stemming.",
    },
    lessons: {
      id: "Membandingkan performa model klasik dan deep learning pada NLP serta melihat betapa krusialnya preprocessing teks informal.",
      en: "Comparing classical and deep learning models in NLP underscored how crucial preprocessing is for informal text.",
    },
    techStack: [
      "Python",
      "Django",
      "scikit-learn",
      "TensorFlow/Keras",
      "Streamlit",
      "Pandas",
      "Sastrawi",
    ],
    features: {
      id: [
        "Klasifikasi sentimen ulasan (positif/negatif/netral)",
        "Perbandingan Random Forest vs Bi-LSTM",
        "Visualisasi distribusi sentimen per aplikasi",
        "Word cloud kata dominan per kategori",
        "Filter ulasan berdasarkan rating & tanggal",
      ],
      en: [
        "Review sentiment classification (positive/negative/neutral)",
        "Random Forest vs Bi-LSTM comparison",
        "Per-app sentiment distribution charts",
        "Word cloud per sentiment category",
        "Filter by rating & date",
      ],
    },
    repoUrl: "https://github.com/MasterPandaa/Sentilytics-AI",
  },
  {
    id: 14,
    slug: "movie-recommendation-gnn",
    title: "Dashboard Rekomendasi Film (GNN)",
    category: "web",
    subcategories: ["Entertainment", "Machine Learning"],
    type: "personal",
    partner: "-",
    role: { id: "Data Scientist / Developer", en: "Data Scientist / Developer" },
    period: "2025",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Sistem rekomendasi film menggunakan Graph Neural Network untuk menangkap hubungan kompleks pengguna-film.",
      en: "A movie recommendation system using Graph Neural Networks to capture complex user-movie relationships.",
    },
    overview: {
      id: "Dashboard ini membangun graf hubungan pengguna, film, dan genre untuk menghasilkan rekomendasi yang lebih relevan dibanding collaborative filtering standar. GNN mempelajari embedding setiap node lalu merekomendasikan film berdasarkan kedekatan embedding.",
      en: "This dashboard builds a user-movie-genre graph for more relevant recommendations than standard collaborative filtering. The GNN learns node embeddings and recommends titles by embedding proximity.",
    },
    challenges: {
      id: "Menjaga komputasi graf tetap efisien meski jumlah node terus bertambah. Saya menerapkan subgraph sampling saat training untuk menekan beban komputasi.",
      en: "Keeping graph computation efficient as node counts grow. I applied subgraph sampling during training to keep compute manageable.",
    },
    lessons: {
      id: "Mengeksplorasi pendekatan GNN untuk sistem rekomendasi sekaligus mengoptimalkan komputasi graf.",
      en: "Applied GNNs to build a recommender system while optimizing graph computation.",
    },
    techStack: ["Python", "PyTorch Geometric", "GNN", "Streamlit", "Pandas"],
    features: {
      id: [
        "Rekomendasi film berbasis GNN",
        "Visualisasi graf pengguna-film-genre",
        "Pencarian film & riwayat tontonan",
        "Perbandingan hasil rekomendasi antar model",
        "Antarmuka dashboard interaktif",
      ],
      en: [
        "GNN-based movie recommendations",
        "User-movie-genre graph visualization",
        "Movie search & watch history",
        "Model recommendation comparison",
        "Interactive dashboard UI",
      ],
    },
    repoUrl: "https://github.com/MasterPandaa/CineGraph-AI",
  },
  {
    id: 15,
    slug: "flowerhub",
    title: "Flowerhub Marketplace",
    category: "web",
    subcategories: ["Business", "E-commerce"],
    type: "freelance",
    partner: "Freelance Client",
    role: { id: "Freelance Full-Stack Developer", en: "Freelance Full-Stack Developer" },
    period: "Jun 2024",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Platform marketplace jual-beli bunga yang menghubungkan florist dengan pembeli secara online.",
      en: "An online flower marketplace connecting local florists with buyers.",
    },
    overview: {
      id: "Flowerhub adalah marketplace khusus produk bunga, mulai dari rangkaian segar hingga karangan bunga acara, lengkap dengan katalog, keranjang belanja, dan pembayaran online.",
      en: "Flowerhub is a dedicated marketplace for flower products, from fresh arrangements to event bouquets, complete with catalog browsing, shopping cart, and online payments.",
    },
    challenges: {
      id: "Menyeimbangkan fleksibilitas katalog untuk pesanan kustom dengan kemudahan pengelolaan bagi florist kecil. Solusinya adalah struktur produk dengan varian dan opsi kustomisasi.",
      en: "Balancing catalog flexibility for custom orders with simplicity for small florists. I solved this with product variants and built-in customization options.",
    },
    lessons: {
      id: "Merancang e-commerce niche dengan kustomisasi produk sambil menjaga alur UX tetap sederhana bagi pelaku usaha kecil.",
      en: "Designing niche e-commerce with product customization while keeping UX straightforward for small business owners.",
    },
    techStack: ["Laravel", "PHP", "MySQL", "Bootstrap", "Midtrans"],
    features: {
      id: [
        "Katalog produk bunga dengan varian & kustomisasi",
        "Keranjang belanja & checkout online",
        "Integrasi payment gateway",
        "Manajemen stok & pesanan untuk florist",
        "Ulasan & rating produk",
      ],
      en: [
        "Flower catalog with variants & customization",
        "Cart & online checkout",
        "Payment gateway integration",
        "Florist stock & order management",
        "Product reviews & ratings",
      ],
    },
    repoUrl: "https://github.com/MasterPandaa/Flowerhub",
  },
  {
    id: 16,
    slug: "bait-parfum",
    title: "BAIT Parfum Marketplace",
    category: "web",
    subcategories: ["Business", "E-commerce"],
    type: "freelance",
    partner: "Freelance Client",
    role: { id: "Freelance Full-Stack Developer", en: "Freelance Full-Stack Developer" },
    period: "Jun 2024",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Marketplace parfum yang menghubungkan penjual dan pembeli dalam satu platform terpusat.",
      en: "A perfume marketplace connecting sellers and buyers on a centralized platform.",
    },
    overview: {
      id: "BAIT adalah marketplace khusus parfum yang menyajikan katalog detail varian aroma, ukuran botol, pencarian per kategori, serta manajemen pesanan dan pembayaran.",
      en: "BAIT is a dedicated perfume marketplace featuring fragrance variants, bottle sizes, category-based search, plus order management and payments.",
    },
    challenges: {
      id: "Menyusun kategorisasi parfum yang informatif (aroma, konsentrasi, ukuran) agar pembeli mudah menemukan produk sesuai preferensi. Solusinya adalah filter multi-atribut dan deskripsi produk yang lebih rinci.",
      en: "Structuring informative perfume categories (scent notes, concentration, size) so buyers can easily match their preferences. Solved with multi-attribute filters and richer product details.",
    },
    lessons: {
      id: "Merancang katalog berbasis atribut detail dan membangun kepercayaan pembeli untuk produk yang sulit dinilai tanpa dicoba langsung.",
      en: "Designing an attribute-heavy catalog and building buyer trust for products that are hard to evaluate before purchase.",
    },
    techStack: ["Laravel", "PHP", "MySQL", "Bootstrap", "Midtrans"],
    features: {
      id: [
        "Katalog parfum dengan filter multi-atribut",
        "Deskripsi produk detail (aroma, konsentrasi, ukuran)",
        "Keranjang belanja & checkout online",
        "Integrasi payment gateway",
        "Manajemen pesanan & stok penjual",
      ],
      en: [
        "Perfume catalog with multi-attribute filters",
        "Detailed descriptions (fragrance, concentration, size)",
        "Cart & online checkout",
        "Payment gateway integration",
        "Seller order & stock management",
      ],
    },
    repoAccess: "private-nda",
  },
  {
    id: 17,
    slug: "uiux-puskesmas-godean",
    title: "UI/UX Skrining Ibu Hamil & Bayi Puskesmas Godean I",
    category: "uiux",
    subcategories: ["Healthcare", "Medical"],
    type: "academic",
    partner: "Puskesmas Godean I",
    role: { id: "UI/UX Designer", en: "UI/UX Designer" },
    period: "2024/2025",
    status: { id: "Archived (Design Concept)", en: "Archived (Design Concept)" },
    shortDesc: {
      id: "Perancangan UI/UX sistem skrining kesehatan ibu hamil dan bayi untuk Puskesmas Godean I.",
      en: "UI/UX design for a maternal and infant health screening system at Puskesmas Godean I.",
    },
    overview: {
      id: "Merancang antarmuka sistem skrining kesehatan ibu hamil dan bayi untuk petugas Puskesmas Godean I, mulai dari riset pengguna (petugas dan kader), wireframe, hingga high-fidelity prototype yang sesuai alur posyandu dan pemeriksaan berkala.",
      en: "Designed the interface for a maternal and infant health screening system at Puskesmas Godean I, from user research with health workers and volunteers to wireframes and a high-fidelity prototype aligned with community check-up workflows.",
    },
    challenges: {
      id: "Memastikan antarmuka tetap mudah digunakan kader dengan latar belakang digital beragam tanpa memangkas data klinis. Tim memecah formulir menjadi alur bertahap (multi-step) dan memakai ikon visual untuk meringankan beban kognitif.",
      en: "Keeping the interface intuitive for volunteers with varied digital literacy while capturing complex clinical data. The team broke forms into multi-step flows and used visual icons to reduce cognitive load.",
    },
    lessons: {
      id: "Pentingnya riset pengguna kontekstual di lapangan sebelum mendesain, terutama untuk tenaga kesehatan garis depan.",
      en: "The importance of contextual field research before designing, especially for frontline healthcare workers.",
    },
    techStack: ["Figma", "Design System", "User Research", "Wireframing", "Prototyping"],
    features: {
      id: [
        "Form skrining ibu hamil bertahap (multi-step)",
        "Modul pemantauan tumbuh kembang bayi",
        "Riwayat pemeriksaan per pasien",
        "Notifikasi jadwal pemeriksaan",
        "Desain ramah kader kesehatan",
      ],
      en: [
        "Multi-step maternal screening form",
        "Infant growth monitoring module",
        "Per-patient examination history",
        "Examination schedule notifications",
        "Volunteer-friendly design",
      ],
    },
    repoAccess: "local-archive",
  },
  {
    id: 18,
    slug: "uiux-bimbingan-unisa",
    title: "UI/UX SIM Bimbingan Akademik UNISA",
    category: "uiux",
    subcategories: ["Business", "Education"],
    type: "academic",
    partner: "Universitas 'Aisyiyah Yogyakarta (UNISA)",
    role: { id: "UI/UX Designer", en: "UI/UX Designer" },
    period: "2024/2025",
    status: { id: "Archived (Design Concept)", en: "Archived (Design Concept)" },
    shortDesc: {
      id: "Perancangan UI/UX sistem manajemen bimbingan akademik untuk Universitas 'Aisyiyah Yogyakarta.",
      en: "UI/UX design for an academic advising management system at Universitas 'Aisyiyah Yogyakarta.",
    },
    overview: {
      id: "Merancang antarmuka sistem bimbingan akademik yang menjembatani interaksi mahasiswa dan dosen PA: penjadwalan konsultasi, pencatatan progres akademik, dan riwayat bimbingan. Fokus pada kemudahan akses dua peran utama.",
      en: "Designed the interface bridging students and academic advisors: consultation scheduling, progress tracking, and advising history, focused on ease of access for both main roles.",
    },
    challenges: {
      id: "Satu sistem melayani dua peran dengan kebutuhan berbeda tanpa membingungkan. Solusinya: dashboard terpisah dengan navigasi disesuaikan namun tetap konsisten secara visual.",
      en: "One system serving two roles without confusion. Solution: separate dashboards with role-tailored navigation but consistent visuals.",
    },
    lessons: {
      id: "Merancang sistem multi-peran yang konsisten secara visual, dan memahami kebutuhan tiap peran secara mendalam.",
      en: "Designing multi-role systems that stay visually consistent, and understanding each role's needs deeply.",
    },
    techStack: ["Figma", "Design System", "User Research", "Wireframing", "Prototyping"],
    features: {
      id: [
        "Penjadwalan konsultasi bimbingan akademik",
        "Pencatatan progres akademik mahasiswa",
        "Riwayat bimbingan per semester",
        "Dashboard terpisah mahasiswa & dosen PA",
        "Notifikasi jadwal & pengingat bimbingan",
      ],
      en: [
        "Advising consultation scheduling",
        "Student academic progress tracking",
        "Per-semester advising history",
        "Separate dashboards for students & advisors",
        "Schedule & advising reminders",
      ],
    },
    repoAccess: "local-archive",
  },
  {
    id: 19,
    slug: "hope-labirin",
    title: "HOPE — Game Labirin Rumah Sakit",
    category: "app",
    subcategories: ["Game", "Desktop", "C++"],
    type: "academic",
    partner: "-",
    role: { id: "Game Developer", en: "Game Developer" },
    period: "2023",
    status: { id: "Archived", en: "Archived" },
    shortDesc: {
      id: "Game labirin bertema rumah sakit berbasis C++ konsol, mengangkat cerita pasien mencari jalan keluar penuh harapan.",
      en: "A hospital-themed maze game built in C++ console, telling the story of a patient searching for a hopeful way out.",
    },
    overview: {
      id: "HOPE adalah game labirin sederhana berbasis konsol yang dikembangkan menggunakan C++. Pemain menavigasi lorong rumah sakit yang berkelok untuk menemukan pintu keluar sambil menghindari rintangan. Proyek ini fokus pada logika algoritmik, struktur data array 2D, dan rendering karakter ASCII yang responsif terhadap input keyboard.",
      en: "HOPE is a simple console-based maze game developed in C++. Players navigate a winding hospital corridor to find the exit while avoiding obstacles. The project focuses on algorithmic logic, 2D array data structures, and ASCII rendering responsive to keyboard input.",
    },
    challenges: {
      id: "Membangun mekanik pergerakan real-time di lingkungan konsol tanpa engine game, sekaligus merancang generator labirin yang tetap solvable. Solusinya menggunakan algoritma DFS untuk pembangkitan labirin dan handling input non-blocking.",
      en: "Building real-time movement mechanics in a console environment without a game engine, and designing a maze generator that stays solvable. Solved using DFS for maze generation and non-blocking input handling.",
    },
    lessons: {
      id: "Memperdalam pemahaman struktur data (array 2D, stack) dan logika algoritma pathfinding secara langsung tanpa abstraksi engine.",
      en: "Deepened understanding of data structures (2D arrays, stacks) and pathfinding algorithm logic directly, without engine abstractions.",
    },
    techStack: ["C++", "Console I/O", "DFS Algorithm", "Data Structures"],
    features: {
      id: [
        "Navigasi labirin rumah sakit berbasis ASCII",
        "Pembangkitan labirin dengan algoritma DFS",
        "Input keyboard non-blocking real-time",
        "Sistem skor & waktu penyelesaian",
        "Cerita naratif bertema harapan pasien",
      ],
      en: [
        "ASCII-based hospital maze navigation",
        "DFS-based maze generation",
        "Real-time non-blocking keyboard input",
        "Score & completion time system",
        "Narrative story on patient hope",
      ],
    },
    repoAccess: "local-archive",
  },
  {
    id: 21,
    slug: "mcu-puskesmas-java",
    title: "Aplikasi MCU Puskesmas (Desktop Java)",
    category: "app",
    subcategories: ["Healthcare", "Desktop", "Java"],
    type: "academic",
    partner: "-",
    role: { id: "Desktop App Developer", en: "Desktop App Developer" },
    period: "2023",
    status: { id: "Archived", en: "Archived" },
    shortDesc: {
      id: "Aplikasi desktop Medical Check-Up untuk Puskesmas berbasis Java Swing, mencatat pemeriksaan pasien secara terstruktur.",
      en: "A desktop Medical Check-Up application for community health centers built with Java Swing, recording structured patient examinations.",
    },
    overview: {
      id: "Aplikasi MCU Puskesmas dikembangkan sebagai proyek akademik menggunakan Java Swing dan koneksi database MySQL via JDBC. Sistem ini mencatat data pasien, hasil pemeriksaan kesehatan dasar (tekanan darah, berat badan, gula darah), dan mencetak laporan MCU untuk digunakan petugas kesehatan di Puskesmas.",
      en: "The Puskesmas MCU app was developed as an academic project using Java Swing with a MySQL database via JDBC. It records patient data, basic health check results (blood pressure, weight, blood sugar), and prints MCU reports for use by health workers at community health centers.",
    },
    challenges: {
      id: "Mengelola state form dan validasi input pada Java Swing yang berbasis event listener manual, serta merancang skema database ringan namun cukup untuk kebutuhan Puskesmas. Solusinya: pemisahan layer DAO dan validasi terpusat di controller.",
      en: "Managing form state and input validation in Java Swing's manual event-listener model, and designing a lightweight but sufficient database schema for community health centers. Solved with DAO layer separation and centralized controller validation.",
    },
    lessons: {
      id: "Pengalaman pertama membangun aplikasi desktop dengan Java Swing + MySQL, memahami pola MVC/DAO, dan pentingnya UX form yang jelas untuk pengguna nonteknis.",
      en: "First experience building a desktop app with Java Swing + MySQL, understanding MVC/DAO patterns, and the importance of clear form UX for non-technical users.",
    },
    techStack: ["Java", "Java Swing", "JDBC", "MySQL", "MVC"],
    features: {
      id: [
        "Pencatatan data pasien Puskesmas",
        "Input hasil pemeriksaan kesehatan dasar",
        "Cetak laporan MCU pasien",
        "Pencarian & filter riwayat pemeriksaan",
        "Manajemen data petugas kesehatan",
      ],
      en: [
        "Community health center patient data recording",
        "Basic health examination result input",
        "Patient MCU report printing",
        "Examination history search & filter",
        "Health worker data management",
      ],
    },
    repoAccess: "local-archive",
  },
  {
    id: 20,
    slug: "satuamc",
    title: "SatuAMC Mobile",
    category: "mobile",
    subcategories: ["Healthcare", "Hospital Services"],
    type: "internship",
    partner: "RS AMC Muhammadiyah Yogyakarta",
    role: { id: "Full-Stack Developer Intern", en: "Full-Stack Developer Intern" },
    period: "Okt 2024 – Jan 2025",
    status: { id: "Internal (Private Client)", en: "Internal (Private Client)" },
    shortDesc: {
      id: "Aplikasi mobile Flutter layanan & direktori RS AMC Muhammadiyah: rawat jalan, rawat inap, IGD/ICU, penunjang, dan telekonsultasi.",
      en: "A Flutter hospital services companion app for RS AMC Muhammadiyah covering clinics, inpatient rooms, IGD/ICU, support units, and teleconsultation.",
    },
    overview: {
      id: "SatuAMC Mobile (`mobile_amc`) menyatukan informasi layanan RS AMC Muhammadiyah Yogyakarta ke dalam satu aplikasi Flutter berbasis Material Design. Pasien dapat menelusuri 14 klinik Rawat Jalan, 8 Layanan Penunjang, informasi kamar Rawat Inap (VIP–Kelas 3), layanan IGD/ICU/NICU, hingga telekonsultasi via `url_launcher`.",
      en: "SatuAMC Mobile (`mobile_amc`) brings RS AMC Muhammadiyah Yogyakarta's service directory into one Material Design Flutter app. Visitors browse 14 outpatient clinics (Rawat Jalan), 8 support units (Layanan Penunjang), inpatient room tiers (VIP–Kelas 3), IGD/ICU/NICU info, and teleconsultation via `url_launcher`.",
    },
    challenges: {
      id: "Menyajikan puluhan halaman klinik dan fasilitas dengan struktur konsisten tanpa duplikasi kode UI. Diselesaikan menggunakan template halaman reusable (`klinik_template.dart`, `layanan_template.dart`) dan dataset Dart lokal terstruktur di `lib/data/`.",
      en: "Presenting dozens of clinic and facility pages consistently without duplicating layout code. Solved with reusable templates (`klinik_template.dart`, `layanan_template.dart`) backed by structured local Dart datasets in `lib/data/`.",
    },
    lessons: {
      id: "Pola template yang rapi memudahkan tim IT rumah sakit memperbarui jadwal atau nomor layanan cukup dari satu sumber data lokal sebelum integrasi API.",
      en: "Clean template patterns make it straightforward for hospital IT staff to update schedules or contact links from local data files prior to REST API integration.",
    },
    techStack: ["Flutter", "Dart", "Material Design", "url_launcher", "Font Awesome"],
    features: {
      id: [
        "14 klinik Rawat Jalan dengan template navigasi seragam (`klinik_template.dart`)",
        "8 Layanan Penunjang (Farmasi, Lab, Radiologi, Fisioterapi, Home Care, dll.)",
        "Galeri fasilitas Rawat Inap (VIP, Kelas 1–3) serta info IGD, ICU/NICU & Test Covid",
        "Direktori Call Center & Telekonsultasi terhubung langsung lewat `url_launcher`",
      ],
      en: [
        "14 outpatient clinics (Rawat Jalan) built on a shared template (`klinik_template.dart`)",
        "8 support services (Farmasi, Lab, Radiologi, Fisioterapi, Home Care, and more)",
        "Inpatient room showcase (VIP, Kelas 1–3) plus IGD, ICU/NICU & Test Covid pages",
        "Call center and teleconsultation handoff powered by `url_launcher`",
      ],
    },
    image: projectAsset("projects/satuamc/banner.webp"),
    scrimColor: "#27166a",
    mobileImage: projectAsset("projects/satuamc/card-mobile.webp"),
    detailImage: projectAsset("projects/satuamc/detail-web.webp"),
    detailMobileImage: projectAsset("projects/satuamc/detail-mobile.webp"),
    repoAccess: "private-nda",
  },
  {
    id: 22,
    slug: "mimik-plus",
    title: "Mimik-Plus",
    category: "extension",
    subcategories: ["Browser Extension", "Documentation", "AI"],
    type: "personal",
    partner: "Open Source (MIT)",
    role: { id: "Maintainer & Extension Developer", en: "Maintainer & Extension Developer" },
    period: "2026",
    status: { id: "Online (v1.8.0)", en: "Online (v1.8.0)" },
    shortDesc: {
      id: "Ekstensi browser open-source gratis dan 100% lokal yang mengubah klik menjadi panduan langkah demi langkah lengkap dengan Smart Blur, caption AI opsional, dan ekspor PDF/DOCX/Video.",
      en: "A free, local-first open-source browser extension that turns browser clicks into step-by-step guides with Smart Blur, optional AI captions, and PDF/DOCX/Video export.",
    },
    overview: {
      id: "Mimik-Plus adalah fork komunitas dari proyek open-source Mimik untuk Chrome, Edge, Brave, Opera, dan Firefox. Setiap klik dan input teks direkam otomatis menjadi panduan bernomor lengkap dengan tangkapan layar area klik serta sorotan elemen. Seluruh data tersimpan lokal di browser tanpa akun atau unggahan cloud, dilengkapi 7 bahasa antarmuka, pintasan keyboard kustom, tema Light/Dark, narasi suara, serta dukungan multi-provider AI (OpenAI, Gemini, Anthropic, DeepSeek, OpenRouter, hingga server lokal).",
      en: "Mimik-Plus is a community-maintained fork of open-source Mimik for Chrome, Edge, Brave, Opera, and Firefox. Every click and typed field is automatically captured as a numbered step with cropped, highlighted screenshots. Everything stays locally in the browser with no account or cloud uploads, expanded with 7 full UI languages, customizable keyboard shortcuts, Light/Dark themes, voice narration, and multi-provider AI support (OpenAI, Gemini, Anthropic, DeepSeek, OpenRouter, or custom servers).",
    },
    challenges: {
      id: "Menjaga kompatibilitas lintas browser (Chromium, Opera, dan Firefox MV3) sambil menangani penyimpanan media lokal berkapasitas besar, privasi data sensitif (Smart Blur permanen saat ekspor), dan alur state perekaman yang kompleks. Solusinya: arsitektur WXT + React 19 + XState + Dexie IndexedDB dengan pipeline ekspor in-browser (jsPDF, docx, gifenc, mediabunny) serta suite pengujian Vitest & Playwright.",
      en: "Maintaining cross-browser compatibility (Chromium, Opera, and Firefox MV3) while handling local media storage, sensitive-data privacy (flattened Smart Blur on export), and complex recording states. Solved with WXT + React 19 + XState + Dexie IndexedDB, an in-browser export pipeline (jsPDF, docx, gifenc, mediabunny), and a Vitest + Playwright test suite.",
    },
    lessons: {
      id: "Membangun ekstensi Manifest V3 lintas browser yang benar-benar local-first menuntut manajemen memori, izin minimal, serta UX onboarding yang jelas agar pengguna nonteknis dapat langsung produktif.",
      en: "Building a truly local-first cross-browser Manifest V3 extension requires careful memory management, minimal permissions, and clear onboarding UX so non-technical users can be productive immediately.",
    },
    techStack: [
      "TypeScript",
      "React",
      "WXT",
      "Tailwind CSS",
      "XState",
      "Zustand",
      "Dexie (IndexedDB)",
      "Vercel AI SDK",
      "Manifest V3",
    ],
    features: {
      id: [
        "Perekaman langkah otomatis dengan crop & highlight elemen klik",
        "Smart Blur privasi untuk email, nomor telepon, kartu, dan elemen pilihan",
        "Ekspor lokal ke PDF, DOCX, HTML, Markdown, Video (MP4/WebM), GIF, dan .mimik",
        "Caption AI opsional (OpenAI, Gemini, Anthropic, DeepSeek, OpenRouter) & narasi suara",
        "7 bahasa antarmuka, tema Light/Dark, shortcut kustom, dan mode Guide Me replay",
      ],
      en: [
        "Automatic step capture with cropped & highlighted click screenshots",
        "Smart Blur privacy for emails, phone numbers, cards, and picked elements",
        "Local in-browser export to PDF, DOCX, HTML, Markdown, Video (MP4/WebM), GIF, and .mimik",
        "Optional AI captions (OpenAI, Gemini, Anthropic, DeepSeek, OpenRouter) & voice narration",
        "7 full UI languages, Light/Dark themes, custom shortcuts, and interactive Guide Me replay",
      ],
    },
    image: projectAsset("projects/mimik-plus/banner.webp"),
    scrimColor: "#5058a7",
    screenshots: [
      {
        src: projectAsset("projects/mimik-plus/dashboard-and-sidepanel.png"),
        caption: {
          id: "Dashboard Full-View & Side Panel",
          en: "Full-View Dashboard & Side Panel",
        },
      },
      {
        src: projectAsset("projects/mimik-plus/onboarding-ai.png"),
        caption: {
          id: "Pengaturan Caption AI Opsional",
          en: "Optional AI Captions Setup",
        },
      },
      {
        src: projectAsset("projects/mimik-plus/onboarding-voice.jpg"),
        caption: {
          id: "Narasi Suara (Talk, Then Act)",
          en: "Voice Narration (Talk, Then Act)",
        },
      },
      {
        src: projectAsset("projects/mimik-plus/onboarding-blur.png"),
        caption: {
          id: "Preset Smart Blur Data Sensitif",
          en: "Smart Blur Sensitive Data Presets",
        },
      },
      {
        src: projectAsset("projects/mimik-plus/onboarding-done.png"),
        caption: {
          id: "Onboarding 5 Langkah Siap Rekam",
          en: "5-Step Private Onboarding Ready",
        },
      },
      {
        src: projectAsset("projects/mimik-plus/onboarding-welcome.jpg"),
        caption: {
          id: "Layar Selamat Datang",
          en: "Welcome Screen",
        },
      },
      {
        src: projectAsset("projects/mimik-plus/onboarding-pin.png"),
        caption: {
          id: "Panduan Pin Ekstensi ke Toolbar",
          en: "Pin Extension to Toolbar Guide",
        },
      },
    ],
    demoUrl: "https://github.com/MasterPandaa/Mimik-Plus/releases/latest",
    repoUrl: "https://github.com/MasterPandaa/Mimik-Plus",
  },
  {
    id: 23,
    slug: "qando",
    title: "Qando — Virtual QR Camera",
    category: "extension",
    subcategories: ["Browser Extension", "QA Testing", "WebRTC"],
    type: "personal",
    partner: "Open Source (MIT)",
    role: { id: "Creator & Extension Developer", en: "Creator & Extension Developer" },
    period: "2026",
    status: { id: "Online (v1.1.0)", en: "Online (v1.1.0)" },
    shortDesc: {
      id: "Ekstensi kamera QR virtual (Manifest V3) yang menyuntikkan stream video QR Code 720p @ 30 FPS ke getUserMedia() untuk pengujian scanner web instan secara offline.",
      en: "A virtual QR camera browser extension (Manifest V3) injecting a 720p @ 30 FPS QR Code video stream into getUserMedia() for instant offline web scanner QA testing.",
    },
    overview: {
      id: "Qando adalah ekstensi browser gratis dan open-source untuk Chrome, Opera, Edge, Brave, dan Firefox yang mengintersepsi navigator.mediaDevices.getUserMedia() secara lokal lalu mengalirkan video QR Code kontras tinggi 1280×720 @ 30 FPS langsung ke pemindai QR/barcode berbasis web. QA engineer, developer, maupun presenter demo dapat menguji html5-qrcode, ZXing, jsQR, atau BarcodeDetector tanpa ponsel, tanpa cetak barcode, dan tanpa driver virtual camera seperti OBS.",
      en: "Qando is a free, open-source browser extension for Chrome, Opera, Edge, Brave, and Firefox that intercepts navigator.mediaDevices.getUserMedia() locally and feeds a high-contrast 1280×720 @ 30 FPS QR Code video stream directly into web-based QR/barcode scanners. QA engineers, developers, and presenters can test html5-qrcode, ZXing, jsQR, or BarcodeDetector without a phone, printed barcodes, or heavy OBS virtual camera drivers.",
    },
    challenges: {
      id: "Mengintersepsi getUserMedia() sebelum skrip halaman berjalan, menjaga agar library scanner ketat tidak berhenti pada frame statis, serta mematuhi Trusted Types CSP pada situs modern. Solusinya: injeksi Dual-World (ISOLATED storage bridge + MAIN world hook di document_start), frame heartbeat 2×2 piksel pada canvas.captureStream(30), dan rendering badge status aman tanpa innerHTML.",
      en: "Intercepting getUserMedia() before page scripts execute, keeping strict scanner libraries from stalling on static frames, and complying with Trusted Types CSP on hardened sites. Solved via Dual-World injection (ISOLATED storage bridge + MAIN world hook at document_start), a 2×2 pixel frame heartbeat on canvas.captureStream(30), and TrustedHTML-safe status badges without innerHTML.",
    },
    lessons: {
      id: "Memahami secara mendalam WebRTC MediaStreamTrack, isolasi world Manifest V3, serta bagaimana alat QA ringan yang fokus pada satu masalah nyata dapat memangkas waktu pengujian harian secara signifikan.",
      en: "Gained deep insight into WebRTC MediaStreamTrack, Manifest V3 world isolation, and how a lightweight QA tool laser-focused on one real pain point can dramatically cut daily testing friction.",
    },
    techStack: [
      "JavaScript",
      "Manifest V3",
      "WebRTC API",
      "HTML5 Canvas",
      "BarcodeDetector API",
      "CSS Design Tokens",
    ],
    features: {
      id: [
        "Stream video QR Code virtual 1280×720 @ 30 FPS langsung ke getUserMedia()",
        "Ganti payload QR real-time via Preset & 10-item Quick History tanpa reload halaman",
        "Built-in Qando Test Scanner dengan toggle Demo QR ↔ Kamera Normal",
        "100% lokal & offline tanpa panggilan jaringan eksternal atau driver OS",
        "Kompatibel dengan Chrome, Opera, Edge, Brave, dan Firefox (Gecko >= 109)",
      ],
      en: [
        "Virtual 1280×720 @ 30 FPS QR Code video stream injected into getUserMedia()",
        "Real-time QR payload switching via Presets & 10-item Quick History without page reload",
        "Built-in Qando Test Scanner with live Demo QR ↔ Normal Camera toggle",
        "100% local & offline with zero external network calls or OS virtual camera drivers",
        "Compatible with Chrome, Opera, Edge, Brave, and Firefox (Gecko >= 109)",
      ],
    },
    image: projectAsset("projects/qando/banner.webp"),
    scrimColor: "#198367",
    screenshots: [
      {
        src: projectAsset("projects/qando/popup.png"),
        caption: {
          id: "Extension Popup — Toggle, Preset, Preview QR & Riwayat Cepat",
          en: "Extension Popup — Master Toggle, Presets, Live QR Preview & Quick History",
        },
      },
      {
        src: projectAsset("projects/qando/welcome.png"),
        caption: {
          id: "Halaman Welcome & Onboarding 3 Langkah",
          en: "Welcome & 3-Step Onboarding Page",
        },
      },
      {
        src: projectAsset("projects/qando/test-scanner.png"),
        caption: {
          id: "Built-in Test Scanner — Demo QR ↔ Kamera Normal",
          en: "Built-in Test Scanner — Demo QR ↔ Normal Camera",
        },
      },
    ],
    demoUrl: "https://github.com/MasterPandaa/Qando/releases/latest",
    repoUrl: "https://github.com/MasterPandaa/Qando",
  },
  {
    id: 24,
    slug: "ultimate-gravity",
    title: "UltimateGravity",
    category: "app",
    subcategories: ["AI Agent", "QA Automation", "Developer Tools"],
    type: "personal",
    partner: "Open Source",
    role: { id: "Creator & Maintainer", en: "Creator & Maintainer" },
    period: "2026",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Production harness untuk Google Antigravity dengan integrasi MCP, otomasi PowerShell, dan benchmark verifikasi otomatis.",
      en: "Production harness for Google Antigravity with MCP tools, PowerShell automation, and verifiable test benchmarks.",
    },
    overview: {
      id: "UltimateGravity mengubah Google Antigravity menjadi workflow engineer otonom yang menguji dan membuktikan hasil kerjanya sendiri. Setiap perubahan kode diverifikasi dengan eksekusi nyata dan suite benchmark agar tidak bergantung pada asumsi.",
      en: "UltimateGravity turns Google Antigravity into an autonomous engineering workflow that tests and verifies its own output through real execution and benchmark checks instead of assumed fixes.",
    },
    challenges: {
      id: "Menjaga perilaku agent tetap terkendali di host Windows dengan RAM terbatas sambil memisahkan peran engineering, QA, dan security audit.",
      en: "Keeping agent workflows disciplined on a memory-constrained Windows host while cleanly separating engineering, QA, and security audit responsibilities.",
    },
    lessons: {
      id: "Harness yang efektif lebih bergantung pada verifikasi deterministik dan guardrail jelas dibanding prompt panjang.",
      en: "Effective agent harnesses rely on deterministic verification and strict guardrails rather than sprawling prompts.",
    },
    techStack: ["Python", "MCP", "PowerShell", "Playwright", "Gemini API", "GitHub Actions"],
    features: {
      id: [
        "Orkestrasi workflow multi-peran dengan guardrail verifikasi",
        "Integrasi MCP tools dan skrip otomasi PowerShell",
        "Pre-commit audit dan suite benchmark terukur",
        "Mode hemat sumber daya untuk host Windows 8GB RAM",
      ],
      en: [
        "Multi-role workflow orchestration with verification guardrails",
        "MCP tool integration and PowerShell automation scripts",
        "Automated pre-commit audit and benchmark suite",
        "Resource-aware setup tuned for 8GB RAM Windows hosts",
      ],
    },
    image: projectAsset("projects/ultimate-gravity/banner.webp"),
    mobileImage: projectAsset("projects/ultimate-gravity/card-mobile.webp"),
    detailImage: projectAsset("projects/ultimate-gravity/detail-web.webp"),
    detailMobileImage: projectAsset("projects/ultimate-gravity/detail-mobile.webp"),
    repoUrl: "https://github.com/MasterPandaa/UltimateGravity",
  },
  {
    id: 25,
    slug: "ml-visual",
    title: "ML-Visual",
    category: "web",
    subcategories: ["Machine Learning", "Data Visualization", "Education"],
    type: "personal",
    partner: "Open Source",
    role: { id: "Creator & Full-Stack Developer", en: "Creator & Full-Stack Developer" },
    period: "2026",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Visualizer interaktif algoritma machine learning berbasis Next.js 16 dan React 19 yang berjalan penuh di browser.",
      en: "Interactive machine learning algorithm visualizer built with Next.js 16 and React 19 running fully client-side.",
    },
    overview: {
      id: "ML-Visual membantu pelajar dan engineer memahami cara kerja algoritma machine learning, deep learning, dan reinforcement learning lewat simulasi langsung di sisi klien tanpa perlu setup server backend.",
      en: "ML-Visual helps learners and engineers understand machine learning, deep learning, and reinforcement learning algorithms through live client-side simulations with zero backend setup.",
    },
    challenges: {
      id: "Menjaga animasi dan perhitungan matematis tetap responsif di browser saat parameter diubah real-time.",
      en: "Keeping browser calculations and interactive visual updates responsive as parameters change in real time.",
    },
    lessons: {
      id: "Memisahkan komputasi numerik dari state tampilan membuat aplikasi edukasi interaktif lebih mudah dirawat.",
      en: "Decoupling numerical computation from UI state makes interactive educational apps easier to maintain.",
    },
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion"],
    features: {
      id: [
        "Simulasi interaktif algoritma ML langsung di browser",
        "Komputasi 100% client-side tanpa ketergantungan backend",
        "Dukungan unggah/parse dataset CSV via browser",
        "State interaktif cepat untuk eksplorasi parameter",
      ],
      en: [
        "Interactive ML algorithm simulations directly in the browser",
        "100% client-side computation with no backend dependency",
        "In-browser CSV dataset parsing support",
        "Fast interactive state updates for parameter tuning",
      ],
    },
    repoUrl: "https://github.com/MasterPandaa/ML-Visual",
  },
  {
    id: 26,
    slug: "prompt-engineering-collection",
    title: "Prompt-Engineering-Collection",
    category: "app",
    subcategories: ["AI Safety", "SAST", "Research"],
    type: "academic",
    partner: "Universitas 'Aisyiyah Yogyakarta",
    role: { id: "Lead Researcher", en: "Lead Researcher" },
    period: "2026",
    status: { id: "Online (v1.1.0)", en: "Online (v1.1.0)" },
    shortDesc: {
      id: "Dataset empiris 200 program Python hasil GPT-5 lintas 4 strategi prompt, diaudit DeepSource SAST pada 7 kategori kualitas (SISTEMASI, SINTA 3).",
      en: "Empirical dataset of 200 GPT-5 Python programs across 4 prompting strategies, evaluated with DeepSource SAST across 7 quality categories (SISTEMASI, SINTA 3).",
    },
    overview: {
      id: "Repositori pendamping publikasi SINTA 3 di jurnal SISTEMASI (Vol. 15 No. 5, hal. 1873–1885, Mei 2026) yang mengarsipkan 200 repositori eksperimen (207 file Python, 72.612 LOC) hasil GPT-5 (High-Reasoning) pada 4 strategi prompt (Zero-shot, Few-shot, Chain-of-Thought, Role-based) × 5 game Pygame × 10 iterasi, beserta hasil audit 6.932 temuan DeepSource SAST.",
      en: "Companion repository to the SINTA 3 SISTEMASI paper (Vol. 15 No. 5, pp. 1873–1885, May 2026), archiving 200 experiment repositories (207 Python files, 72,612 LOC) generated by GPT-5 (High-Reasoning) across 4 prompting strategies (Zero-shot, Few-shot, Chain-of-Thought, Role-based) × 5 Pygame tasks × 10 runs, alongside 6,932 DeepSource SAST findings.",
    },
    challenges: {
      id: "Menjaga reproduktibilitas dan integritas 200 sampel arsip kode LLM lintas 4 strategi prompt tanpa corpus drift, termasuk melestarikan 2 spesimen error sintaks dan 1 direktori kosong apa adanya. Diselesaikan dengan skrip verifikasi AST/integritas (verify_dataset.py) serta GitHub Actions CI otomatis.",
      en: "Preserving reproducibility and integrity across 200 archival LLM code repositories without corpus drift, including keeping 2 raw syntax-error specimens and 1 empty run intact. Solved with a stdlib AST/integrity verifier (verify_dataset.py) and automated GitHub Actions CI.",
    },
    lessons: {
      id: "Strategi Few-shot menghasilkan total temuan terendah (1.328/6.932) dan Zero-shot mencatat 0 temuan Security, sedangkan Chain-of-Thought memicu temuan Security & Critical tertinggi—membuktikan SAST di CI/CD tetap wajib sebelum merge.",
      en: "Few-shot yielded the lowest total issue count (1,328/6,932) and Zero-shot achieved 0 Security findings, while Chain-of-Thought triggered the most Security and Critical issues—proving automated SAST CI/CD gating remains essential.",
    },
    techStack: [
      "Python",
      "Pygame",
      "GPT-5",
      "Prompt Engineering",
      "DeepSource",
      "SAST",
      "GitHub Actions",
    ],
    features: {
      id: [
        "200 repositori eksperimen (207 file Python, 72.612 LOC) lintas 4 strategi prompt × 5 game Pygame",
        "Evaluasi 6.932 temuan DeepSource SAST pada 7 kategori kualitas & distribusi severitas",
        "Verifikator integritas korpus & AST otomatis (verify_dataset.py) terintegrasi GitHub Actions CI",
        "Arsip eksperimen read-only selaras 1:1 dengan artikel jurnal SISTEMASI (SINTA 3)",
      ],
      en: [
        "200 experiment repositories (207 Python files, 72,612 LOC) across 4 prompt strategies × 5 Pygame games",
        "6,932 DeepSource SAST findings analyzed across 7 quality categories and severity tiers",
        "Stdlib corpus & AST integrity verifier (verify_dataset.py) enforced via GitHub Actions CI",
        "Read-only archival layout aligned 1:1 with the peer-reviewed SISTEMASI (SINTA 3) paper",
      ],
    },
    image: projectAsset("projects/prompt-engineering-collection/banner.webp"),
    scrimColor: "#333a43",
    mobileImage: projectAsset("projects/prompt-engineering-collection/card-mobile.webp"),
    detailImage: projectAsset("projects/prompt-engineering-collection/detail-web.webp"),
    detailMobileImage: projectAsset("projects/prompt-engineering-collection/detail-mobile.webp"),
    repoUrl: "https://github.com/MasterPandaa/Prompt-Engineering-Collection",
    referenceUrl: "https://doi.org/10.32520/stmsi.v15i5.6395",
    referenceLabel: {
      id: "Baca Jurnal (DOI)",
      en: "Read Paper (DOI)",
    },
  },
  {
    id: 27,
    slug: "virtual-printer-v2",
    title: "Virtual-Printer-V2",
    category: "app",
    subcategories: ["QA Tooling", "Networking", "POS"],
    type: "personal",
    partner: "Open Source",
    role: { id: "Creator & Developer", en: "Creator & Developer" },
    period: "2025",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Emulator printer jaringan RAW TCP/IP 4-port konkuren dengan parsing PDF otomatis dan inspeksi hex dump.",
      en: "Concurrent 4-port RAW TCP/IP network printer emulator with automated PDF parsing and hex dump inspection.",
    },
    overview: {
      id: "Dibuat untuk mempercepat pengujian integrasi cetak struk POS dan payload ESC/POS tanpa perlu perangkat printer thermal fisik. Mendukung 4 port TCP/IP secara bersamaan lengkap dengan arsip output dan tampilan hex dump.",
      en: "Built to speed up POS receipt and ESC/POS payload testing without physical thermal printers. Listens on 4 concurrent TCP/IP ports with output archiving and hex dump inspection.",
    },
    challenges: {
      id: "Menangani koneksi socket konkuren tanpa kehilangan byte payload ESC/POS yang dikirim sistem POS.",
      en: "Handling concurrent socket connections without dropping raw ESC/POS byte payloads from POS clients.",
    },
    lessons: {
      id: "Emulator perangkat keras sederhana bisa menghemat jam QA manual saat menguji alur cetak multi-cabang.",
      en: "Focused hardware emulators save hours of manual QA when verifying multi-station printing flows.",
    },
    techStack: ["Python", "TCP/IP", "Socket Programming", "ESC/POS", "QA Tools"],
    features: {
      id: [
        "Listener RAW TCP/IP 4-port secara konkuren",
        "Parsing otomatis payload ESC/POS & PDF",
        "Inspeksi hex dump untuk debugging protokol",
        "Simulasi cetak tanpa printer fisik",
      ],
      en: [
        "Concurrent 4-port RAW TCP/IP listeners",
        "Automated ESC/POS & PDF payload parsing",
        "Hex dump inspection for protocol debugging",
        "Physical-printer-free receipt testing",
      ],
    },
    repoUrl: "https://github.com/MasterPandaa/Virtual-Printer-V2",
  },
  {
    id: 28,
    slug: "jansen-ai",
    title: "JansenAI",
    category: "app",
    subcategories: ["NLP", "Chatbot", "Python"],
    type: "academic",
    partner: "Universitas 'Aisyiyah Yogyakarta",
    role: { id: "Developer", en: "Developer" },
    period: "2025",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Chatbot NLP ringan berbasis preprocessing NLTK, vektorisasi TF-IDF, dan pencocokan cosine similarity.",
      en: "Lightweight NLP dialogue agent using NLTK preprocessing, TF-IDF vectorization, and cosine similarity matching.",
    },
    overview: {
      id: "JansenAI adalah eksperimen agen percakapan berbasis Information Retrieval tanpa API LLM eksternal, memproses pertanyaan pengguna dengan NLTK lalu mencocokkan kemiripan vektor TF-IDF terhadap korpus jawaban.",
      en: "JansenAI is an information-retrieval dialogue agent that runs without external LLM APIs, preprocessing user queries with NLTK and matching TF-IDF vectors against a curated corpus.",
    },
    challenges: {
      id: "Menjaga relevansi pencocokan kalimat informal ketika korpus jawaban relatif ringkas.",
      en: "Maintaining match relevance on informal phrasing when working with a compact response corpus.",
    },
    lessons: {
      id: "Baseline TF-IDF tetap berguna sebagai pembanding murah dan cepat sebelum beralih ke model LLM.",
      en: "TF-IDF baselines remain a fast, zero-cost benchmark before introducing LLM calls.",
    },
    techStack: ["Python", "NLP", "NLTK", "TF-IDF", "Scikit-Learn"],
    features: {
      id: [
        "Preprocessing teks otomatis dengan NLTK (129 stopword Bahasa Indonesia)",
        "Pencocokan jawaban berbasis TF-IDF & cosine similarity",
        "Berjalan lokal di CLI (jansen.py) tanpa API eksternal atau GPU",
        "20 tebak-tebakan, fakta, 20 tips unik Bahasa Indonesia & 10/10 unit test lulus",
      ],
      en: [
        "Automated text preprocessing with NLTK (129 Indonesian stopwords)",
        "TF-IDF & cosine similarity response matching",
        "Runs locally in CLI (jansen.py) with zero API/GPU calls",
        "20 Indonesian riddles, facts, 20 unique tips & 10/10 passing unit tests",
      ],
    },
    image: projectAsset("projects/jansen-ai/banner.webp"),
    scrimColor: "#1a4261",
    mobileImage: projectAsset("projects/jansen-ai/card-mobile.webp"),
    detailImage: projectAsset("projects/jansen-ai/detail-web.webp"),
    detailMobileImage: projectAsset("projects/jansen-ai/detail-mobile.webp"),
    demoAccess: "preparing",
    repoUrl: "https://github.com/MasterPandaa/JansenAI",
  },
  {
    id: 29,
    slug: "airbnb-cloudera",
    title: "AirBnB-Cloudera",
    category: "app",
    subcategories: ["Data Engineering", "Big Data", "Hadoop"],
    type: "academic",
    partner: "Universitas 'Aisyiyah Yogyakarta",
    role: { id: "Data Engineer", en: "Data Engineer" },
    period: "2025",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Pipeline Cloudera HDFS, Hive, Oozie, dan Spark untuk menganalisis faktor harga pada 74.111 listing Airbnb.",
      en: "Cloudera HDFS, Hive, Oozie, and Spark pipeline analyzing pricing drivers across 74,111 Airbnb listings.",
    },
    overview: {
      id: "Proyek praktikum big data di Cloudera QuickStart VM untuk memuat dataset Airbnb 101,55 MB (74.111 baris, 29 kolom) ke HDFS, membersihkan log_price dan memecah string amenities dengan HiveQL, mengotomasi batch workflow MapReduce lewat Oozie, serta menguji caching RDD di Spark.",
      en: "Big data coursework pipeline on Cloudera QuickStart VM that ingests a 101.55 MB Airbnb CSV (74,111 rows, 29 columns) into HDFS, cleans log_price and explodes amenity arrays with HiveQL, orchestrates MapReduce batch steps via Oozie, and benchmarks Spark RDD caching.",
    },
    challenges: {
      id: "Array fasilitas berbentuk string {...} tidak bisa langsung di-group di CSV biasa, dan VM Cloudera memiliki memori terbatas. Diatasi dengan LATERAL VIEW EXPLODE di Hive, ekspor CSV agregasi terpisah, dan tuning executor Spark.",
      en: "Nested {...} amenity strings cannot be grouped in flat CSV tools, and the Cloudera VM runs under tight memory limits. Addressed using Hive LATERAL VIEW EXPLODE, compact exported summary CSVs, and explicit Spark executor tuning.",
    },
    lessons: {
      id: "Delimiter koma dasar di Hive tidak menangani koma di dalam tanda kutip secara ketat; untuk produksi disarankan memakai OpenCSVSerde atau parser CSV PySpark, sekaligus memfilter artefak sumber Kaggle seperti key kosong dan nilai \\N.",
      en: "Basic comma delimiting in Hive breaks on quoted commas; production pipelines should switch to OpenCSVSerde or PySpark CSV parsing and filter raw Kaggle artifacts such as blank keys and \\N nulls.",
    },
    techStack: [
      "Apache Hadoop",
      "HDFS",
      "Apache Hive",
      "Apache Oozie",
      "Apache Spark",
      "Cloudera",
      "Matplotlib",
    ],
    features: {
      id: [
        "Ingesti dataset Airbnb 74.111 baris (29 kolom, 101,55 MB) ke HDFS",
        "Pembersihan log_price & ekspansi fasilitas dengan HiveQL LATERAL VIEW EXPLODE",
        "Ekspor hasil nyata: 39 baris price_by_amenity.csv & 5 tier price_by_bedrooms.csv (rating >= 90)",
        "Orkestrasi workflow batch MapReduce dengan Oozie & uji caching/tuning RDD di Spark",
      ],
      en: [
        "Ingested 74,111 Airbnb rows (29 columns, 101.55 MB) into HDFS",
        "log_price cleaning & amenity explosion with HiveQL LATERAL VIEW EXPLODE",
        "Verified outputs: 39-row price_by_amenity.csv & 5-tier price_by_bedrooms.csv (rating >= 90)",
        "Oozie MapReduce batch orchestration & Spark RDD caching/tuning checks",
      ],
    },
    image: projectAsset("projects/airbnb-cloudera/banner.webp"),
    scrimColor: "#1a2029",
    mobileImage: projectAsset("projects/airbnb-cloudera/card-mobile.webp"),
    detailImage: projectAsset("projects/airbnb-cloudera/detail-web.webp"),
    detailMobileImage: projectAsset("projects/airbnb-cloudera/detail-mobile.webp"),
    demoUrl: "https://www.kaggle.com/datasets/rupindersinghrana/airbnb-price-dataset",
    repoUrl: "https://github.com/MasterPandaa/AirBnB-Cloudera",
  },
  {
    id: 30,
    slug: "webkita",
    title: "WebKita",
    category: "web",
    subcategories: ["Web Development", "Full-Stack", "Education"],
    type: "academic",
    partner: "Universitas 'Aisyiyah Yogyakarta",
    role: {
      id: "Frontend & Backend Developer (Kelompok 6)",
      en: "Frontend & Backend Developer (Group 6)",
    },
    period: "2023",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Website tugas kelompok semester 3 untuk belajar dasar web (HTML, CSS, JS, PHP & MySQL) lengkap dengan form Sign-Up dan Log-In bertema air.",
      en: "A Semester 3 group project introducing web basics (HTML, CSS, JS, PHP & MySQL) with water-themed Sign-Up and Log-In forms.",
    },
    overview: {
      id: "WebKita adalah proyek tugas kelompok (Kelompok 6) pada mata kuliah Pemrograman Full Stack semester 3. Dirancang agar mudah dipahami oleh pemula dan mahasiswa semester awal, repositori ini menggabungkan halaman pengenalan materi dasar web (HTML, CSS, Bootstrap, JavaScript, PHP, dan SQL) dengan formulir Sign-Up serta Log-In bertema air yang terhubung ke database MySQL.",
      en: "WebKita is a Semester 3 Full-Stack Programming group project (Group 6) built to stay approachable for beginners and early-semester students. It pairs an introductory web-basics homepage (HTML, CSS, Bootstrap, JavaScript, PHP, and SQL) with water-themed Sign-Up and Log-In forms connected to a MySQL database.",
    },
    challenges: {
      id: "Menghubungkan tampilan form HTML/CSS bertema air, validasi input sederhana dengan jQuery, serta penyimpanan data pengguna lewat PHP ke tabel MySQL lokal (databasepfs) agar alur dari halaman web ke database mudah diikuti oleh anggota tim.",
      en: "Connecting the water-themed HTML/CSS forms, lightweight jQuery input validation, and PHP handlers to a local MySQL table (databasepfs) so every teammate could follow the full page-to-database flow.",
    },
    lessons: {
      id: "Memahami alur kerja dasar web full-stack secara utuh—mulai dari tata letak antarmuka, validasi sisi klien, pemrosesan form di server dengan PHP, hingga penyimpanan data dasar di MySQL.",
      en: "Gained practical grounding in the core full-stack web loop—from page layout and client-side validation to server-side PHP form handling and basic MySQL persistence.",
    },
    techStack: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "jQuery", "PHP", "MySQL"],
    features: {
      id: [
        "Halaman utama pengenalan materi dasar web (HTML, CSS, Bootstrap, PHP, JS & SQL)",
        "Form Sign-Up & Log-In bertema air dengan validasi input jQuery",
        "Pemrosesan data formulir PHP yang terhubung ke database MySQL (databasepfs)",
        "Mudah dijalankan secara lokal lewat Laragon atau XAMPP + phpMyAdmin",
      ],
      en: [
        "Homepage introducing web fundamentals (HTML, CSS, Bootstrap, PHP, JS & SQL)",
        "Water-themed Sign-Up & Log-In forms with jQuery input validation",
        "PHP form handlers connected to a local MySQL database (databasepfs)",
        "Easy local setup using Laragon or XAMPP + phpMyAdmin",
      ],
    },
    image: projectAsset("projects/webkita/banner.webp"),
    scrimColor: "#0c3b66",
    mobileImage: projectAsset("projects/webkita/card-mobile.webp"),
    detailImage: projectAsset("projects/webkita/detail-web.webp"),
    detailMobileImage: projectAsset("projects/webkita/detail-mobile.webp"),
    demoAccess: "preparing",
    repoUrl: "https://github.com/MasterPandaa/WebKita",
  },
];

export const categoryMeta: Record<
  ProjectCategory,
  { id: string; en: string; short: string; gradient: string }
> = {
  web: {
    id: "Web",
    en: "Web",
    short: "Web",
    gradient: "from-navy-deep via-navy to-accent",
  },
  mobile: {
    id: "Mobile",
    en: "Mobile",
    short: "Mobile",
    gradient: "from-accent via-accent-blue to-accent-glow",
  },
  uiux: {
    id: "UI/UX",
    en: "UI/UX",
    short: "UI/UX",
    gradient: "from-[oklch(0.55_0.11_25)] via-[oklch(0.6_0.12_45)] to-[oklch(0.7_0.08_60)]",
  },
  app: {
    id: "Aplikasi",
    en: "App",
    short: "App",
    gradient: "from-[oklch(0.35_0.12_150)] via-[oklch(0.5_0.14_170)] to-accent",
  },
  extension: {
    id: "Ekstensi",
    en: "Extension",
    short: "Ext",
    gradient: "from-[oklch(0.45_0.16_275)] via-[oklch(0.52_0.15_295)] to-[oklch(0.6_0.14_315)]",
  },
};

export const typeLabel: Record<ProjectType, { id: string; en: string }> = {
  internship: { id: "Magang", en: "Internship" },
  freelance: { id: "Freelance", en: "Freelance" },
  personal: { id: "Personal", en: "Personal" },
  competition: { id: "Kompetisi", en: "Competition" },
  academic: { id: "Akademik", en: "Academic" },
};
