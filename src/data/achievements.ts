export type AchievementCategory = "award" | "publication";
export type PublicationType = "research" | "community";
export type AwardType = "competition" | "academic";

export interface AchievementCertificate {
  src: string;
  caption: { id: string; en: string };
}

export interface AchievementItem {
  id: number;
  slug: string;
  category: AchievementCategory;
  title: string;
  subtitle?: { id: string; en: string };
  description: { id: string; en: string };
  abstract?: { id: string; en: string };
  methodology?: { id: string; en: string };
  findings?: { id: string[]; en: string[] };
  authors?: string;
  publishedDate?: { id: string; en: string };
  doi?: string;
  keywords: string[];
  year: number;
  issuer?: string;
  publicationType?: PublicationType;
  awardType?: AwardType;
  journal?: string;
  thumbnail?: string;
  detailImage?: string;
  imagePosition?: string;
  scrimColor?: string;
  certificateUrl?: string;
  certificates?: AchievementCertificate[];
  doiUrl?: string;
  actionLabel?: { id: string; en: string };
}

const baseUrl = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
const achievementAsset = (path: string) => `${baseUrl}${path.replace(/^\/+/, "")}`;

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

export const awardTypeMeta: Record<
  AwardType,
  { id: string; en: string; dot: string; text: string; bg: string }
> = {
  competition: {
    id: "Kompetisi",
    en: "Competition",
    dot: "bg-amber-500",
    text: "text-amber-700 dark:text-amber-300",
    bg: "bg-amber-500/10 border-amber-500/30",
  },
  academic: {
    id: "Akademik",
    en: "Academic",
    dot: "bg-sky-500",
    text: "text-sky-700 dark:text-sky-300",
    bg: "bg-sky-500/10 border-sky-500/30",
  },
};

export const achievementItems: AchievementItem[] = [
  // ===== Publikasi Ilmiah (2) =====
  {
    id: 1,
    slug: "sast-llm-code-quality",
    category: "publication",
    title: "SAST Implementation for Evaluating LLM-Generated Code Quality using Prompt Engineering",
    description: {
      id: "Mengaudit 6.932 temuan DeepSource SAST pada 200 snippet game Python buatan GPT-5 (High-Reasoning) untuk membandingkan empat strategi prompt.",
      en: "Audits 6,932 DeepSource SAST findings across 200 GPT-5 (High-Reasoning) Python game snippets to compare four prompting strategies.",
    },
    abstract: {
      id: "Penelitian ini mengukur dampak empat teknik prompt engineering (zero-shot, few-shot, chain-of-thought, dan role-based) terhadap kualitas kode nonfungsional buatan Large Language Model di luar kebenaran fungsional semata. Kode diuji pada tujuh kategori DeepSource: secrets, bug risk, anti-pattern, security, performance, style, dan documentation. Hasilnya menunjukkan trade-off nyata antara jumlah total isu dan kemunculan celah critical, sehingga pemindaian SAST otomatis tetap wajib terpasang di pipeline CI/CD.",
      en: "This study measures how four prompt engineering strategies (zero-shot, few-shot, chain-of-thought, and role-based) affect non-functional code quality beyond pass/fail correctness. Code snippets were scanned across seven DeepSource categories: secrets, bug risk, anti-pattern, security, performance, style, and documentation. Results expose a clear trade-off between total issue volume and critical defect severity, reinforcing automated SAST inside CI/CD pipelines.",
    },
    methodology: {
      id: "Eksperimen kuantitatif pada 5 tugas game Python berbasis Pygame berlawan AI (Pong, Snake, Pacman, Tetris, Chess). Setiap kombinasi 4 strategi prompt × 5 game diulang 10 kali memakai GPT-5 (High-Reasoning) di Windsurf (Sep–Nov 2025), menghasilkan 200 snippet yang dipindai dengan konfigurasi DeepSource SAST yang seragam (< 5% false positive).",
      en: "Quantitative experiment across 5 Pygame tasks with AI opponents (Pong, Snake, Pacman, Tetris, Chess). Each of 4 prompt × 5 game combinations ran 10 iterations via GPT-5 (High-Reasoning) in Windsurf (Sep–Nov 2025), producing 200 snippets scanned with identical DeepSource SAST analyzer settings (< 5% false-positive rate).",
    },
    findings: {
      id: [
        "Few-shot mencatat total isu terendah (1.328 dari 6.932), unggul di anti-pattern (139), performance (13), dan major (114), meski memunculkan 3 isu critical.",
        "Chain-of-Thought mencatat 1.374 isu total dengan hasil terbaik di style (468) dan documentation (685), tetapi tertinggi pada isu critical (5; 3 di logika pathfinding AI) serta security (11, termasuk eval dan pickle).",
        "Zero-shot menghasilkan 1.714 isu total dengan 0 celah security, bug risk terendah (3), dan hanya 1 isu critical.",
        "Role-based (persona Senior Python Game Developer) memicu total isu tertinggi (2.516) karena redundansi di style (1.065) dan documentation (1.170), namun hanya 1 isu critical.",
        "Seluruh teknik mencatat 0 temuan secrets pada skenario game offline tanpa autentikasi.",
      ],
      en: [
        "Few-shot produced the fewest total issues (1,328 of 6,932), leading in anti-pattern (139), performance (13), and major severity (114), with 3 critical issues.",
        "Chain-of-Thought logged 1,374 total issues with the cleanest style (468) and documentation (685), but the most critical findings (5; 3 in AI pathfinding) and security defects (11, including eval and pickle).",
        "Zero-shot totaled 1,714 issues with 0 security flaws, lowest bug risk (3), and 1 critical issue.",
        "Role-based (Senior Python Game Developer persona) generated the most issues (2,516) driven by verbose style (1,065) and documentation (1,170), yet only 1 critical issue.",
        "Secrets recorded 0 findings across all strategies in standalone offline games with no authentication.",
      ],
    },
    authors: "Muhammad Luthfi Abdillah, Tikaridha Hardiani",
    publishedDate: { id: "Diterima 17 Mei 2026", en: "Accepted May 17, 2026" },
    doi: "10.32520/stmsi.v15i5.6395",
    keywords: ["SAST", "LLM", "Prompt Engineering", "DeepSource", "Code Security", "SINTA 3"],
    year: 2026,
    publicationType: "research",
    journal: "SISTEMASI: Jurnal Sistem Informasi (Vol. 15, No. 5, pp. 1873–1885, SINTA 3)",
    detailImage: achievementAsset("achievements/sast-llm-code-quality/banner.webp"),
    imagePosition: "50% 42%",
    scrimColor: "#0d1829",
    doiUrl: "https://doi.org/10.32520/stmsi.v15i5.6395",
  },
  {
    id: 2,
    slug: "si-cuti-asri-medical-center",
    category: "publication",
    title: "Perancangan Sistem Informasi Cuti Berbasis Web pada Rumah Sakit Asri Medical Center",
    description: {
      id: "Merancang sistem pengajuan cuti pegawai berbasis PHP & MySQL dengan approval bertingkat dan cetak surat resmi, lolos 6 uji black-box dengan hasil 100%.",
      en: "Designs a PHP & MySQL hospital leave system with multi-level approval and official letter export, passing all 6 black-box tests at 100%.",
    },
    abstract: {
      id: "Pengelolaan cuti di RS Asri Medical Center (AMC) Muhammadiyah Yogyakarta sebelumnya masih memakai formulir kertas tanpa integrasi ke sistem kepegawaian. Kondisi itu memperlambat proses persetujuan, menyulitkan pelacakan status, dan meningkatkan risiko dokumen hilang. Sistem berbasis web ini menggantikan alur manual agar bagian Sumber Daya Insani (SDI) dan pegawai memiliki catatan digital yang transparan.",
      en: "Leave administration at RS Asri Medical Center (AMC) Muhammadiyah Yogyakarta relied on unintegrated paper forms, delaying approvals, obscuring status tracking, and risking lost records. This web-based system digitizes the workflow so Human Resources (SDI) and staff share transparent, auditable leave records.",
    },
    methodology: {
      id: "Menggunakan Extreme Programming (XP) dalam empat tahap (Planning, Design, Coding, Testing) dengan pengumpulan data kualitatif lewat observasi SDI, wawancara direktur dan staf SDI melalui tim IT rumah sakit, serta studi pustaka. Pemodelan memakai UML (Use Case, 3 Activity Diagram, Sequence Diagram) dan ERD, lalu dibangun dengan PHP dan MySQL.",
      en: "Follows Extreme Programming (XP) across four phases (Planning, Design, Coding, Testing) using qualitative observation at SDI, interviews with the Director and HR staff via the hospital IT team, and literature review. Modeled with UML (Use Case, 3 Activity Diagrams, Sequence Diagram) and ERD, then built in PHP and MySQL.",
    },
    findings: {
      id: [
        "Mendukung lima peran pengguna: Pegawai, Kepala Instalasi (Kains), Manajer, Direktur, dan Admin SDI.",
        "Menyediakan formulir pengajuan online lengkap dengan jenis cuti, rekan pengganti, rentang tanggal, dan unggah dokumen pendukung.",
        "Dilengkapi persetujuan bertingkat, pelacakan status real-time, rekap sisa cuti, dan export dokumen melalui fitur Cetak Surat Cuti.",
        "Seluruh 6 kasus uji black-box (Login, Pengajuan, Upload Dokumen, Approval, Data Cuti, Cetak Surat) berstatus sesuai (100%).",
        "Catatan pengembangan lanjutan: analitik laporan visual, filter lanjutan, notifikasi real-time, enkripsi data sensitif, dan 2FA.",
      ],
      en: [
        "Supports five user roles: Staff, Department Head (Kains), Manager, Director, and SDI Admin.",
        "Provides online requests with leave type, backup coworker, date range, and supporting document upload.",
        "Delivers multi-level approval, real-time status tracking, leave-balance logs, and official letter export (Print Leave Letter).",
        "All 6 black-box test cases (Login, Leave Request, Document Upload, Approval, Leave Records, Letter Export) passed (100%).",
        "Recommended next steps: chart-based reporting, advanced filters, real-time alerts, sensitive-data encryption, and 2FA.",
      ],
    },
    authors: "Muhammad Luthfi Abdillah, Danur Wijayanto",
    publishedDate: { id: "28 Februari 2025", en: "February 28, 2025" },
    doi: "10.33005/sibc.v18i1.419",
    keywords: [
      "Sistem Informasi Cuti",
      "Extreme Programming",
      "UML",
      "Black-box Testing",
      "PHP & MySQL",
    ],
    year: 2025,
    publicationType: "research",
    journal: "Jurnal Sistem Informasi dan Bisnis Cerdas (SIBC, Vol. 18, No. 1, pp. 83–92)",
    detailImage: achievementAsset("achievements/si-cuti-asri-medical-center/banner.webp"),
    imagePosition: "50% 56%",
    scrimColor: "#0f2438",
    doiUrl: "https://doi.org/10.33005/sibc.v18i1.419",
  },

  // ===== Publikasi Pengabdian Masyarakat (2) =====
  {
    id: 3,
    slug: "pkm-pra-ngadisuryan",
    category: "publication",
    title: "Pemanfaatan Canva Untuk Pembuatan Media Presentasi di Lingkungan PRA Ngadisuryan",
    description: {
      id: "Pelatihan praktik langsung desain presentasi Canva bagi 12 ibu-ibu dan remaja putri di Masjid Ngadisuryan Yogyakarta untuk mengurangi kesenjangan keterampilan visual.",
      en: "Hands-on Canva presentation workshop for 12 women and teenage girls at Masjid Ngadisuryan, Yogyakarta, addressing visual design skill gaps.",
    },
    abstract: {
      id: "Ibu-ibu dan remaja putri di Pimpinan Ranting 'Aisyiyah (PRA) Ngadisuryan menghadapi keterbatasan keterampilan desain grafis dan akses alat digital, sehingga media presentasi pengajian maupun acara sosial kurang efektif secara visual. Kegiatan pengabdian yang didanai UNISA Yogyakarta ini melatih penggunaan Canva langsung pada perangkat peserta agar mereka mandiri menyiapkan materi komunikasi.",
      en: "Women and teenage girls in Pimpinan Ranting 'Aisyiyah (PRA) Ngadisuryan faced limited graphic-design skills and digital tool access, leaving community presentation materials visually weak. This UNISA Yogyakarta-funded workshop delivered hands-on Canva training on participants' own devices so they can independently produce clear outreach slides.",
    },
    methodology: {
      id: "Lima tahap pelaksanaan pada 21 Oktober 2024 di Masjid Ngadisuryan, Yogyakarta bersama tim dosen dan mahasiswa TI: (1) wawancara kebutuhan mitra, (2) koordinasi tempat dan materi, (3) penyuluhan prinsip media presentasi, (4) pengenalan fitur dan template Canva, serta (5) praktik langsung dan evaluasi karya peserta.",
      en: "Five execution stages on October 21, 2024 at Masjid Ngadisuryan, Yogyakarta with IT lecturers and students: (1) partner needs interview, (2) venue and material coordination, (3) presentation design briefing, (4) Canva features and templates walkthrough, and (5) guided practice with work evaluation.",
    },
    findings: {
      id: [
        "12 peserta (ibu-ibu dan remaja putri PRA Ngadisuryan) mengikuti sesi penuh memakai perangkat masing-masing.",
        "Peserta mampu merancang media presentasi sendiri untuk kebutuhan pengajian, edukasi, dan agenda organisasi.",
        "Mencatat kendala praktis Canva: butuh koneksi internet stabil, batas aset gratis, dan risiko desain seragam jika terpaku pada template.",
        "Luaran kegiatan mencakup artikel jurnal JPUMRI, video dokumentasi, serta publikasi artikel media massa.",
      ],
      en: [
        "12 participants (women and teenage girls from PRA Ngadisuryan) completed hands-on training on their own devices.",
        "Participants built standalone presentation slides for community study sessions, education, and organizational events.",
        "Documented practical Canva constraints: stable internet dependency, free-asset limits, and template homogeneity.",
        "Deliverables include the JPUMRI journal article, a documentary video, and a mass-media feature article.",
      ],
    },
    authors:
      "Esi Putri Silmina, Zahra Arwananing Tyas, Nadifa Aprilia, Qeis Irsal Zi'ul Haq, Muhammad Luthfi A, Virgiawan Aqil",
    publishedDate: { id: "10 Agustus 2025", en: "August 10, 2025" },
    doi: "10.37859/jpumri.v9i2.9308",
    keywords: [
      "Canva",
      "Media Presentasi",
      "PRA Ngadisuryan",
      "Pengabdian Masyarakat",
      "Literasi Digital",
    ],
    year: 2025,
    publicationType: "community",
    journal: "Jurnal Pengabdian UntukMu NegeRI (JPUMRI, Vol. 9, No. 2, pp. 310–314)",
    detailImage: achievementAsset("achievements/pkm-pra-ngadisuryan/banner.webp"),
    imagePosition: "50% 44%",
    scrimColor: "#0e3b33",
    doiUrl: "https://ejurnal.umri.ac.id/index.php/PengabdianUMRI/article/view/9308",
  },
  {
    id: 4,
    slug: "kkn-dabag-2",
    category: "publication",
    title:
      'Pemberdayaan Masyarakat Terpadu "Dabag Sehat, Cerdas, dan Berdaya" (KKN Pedukuhan Dabag 2, Plumbon, Temon)',
    description: {
      id: "Laporan 31 halaman KKN Kelompok 27 selama 30 hari di Dabag 2, Kulon Progo (115 KK / 327 jiwa), mencakup kesehatan, pemilahan sampah, pemetaan desa, dan literasi keuangan.",
      en: "31-page final report for KKN Group 27's 30-day program in Dabag 2, Kulon Progo (115 households / 327 residents), covering health, waste sorting, village mapping, and financial literacy.",
    },
    abstract: {
      id: "Sebagai Ketua Kelompok 27 (10 mahasiswa lintas 8 prodi), saya mengoordinasikan pelaksanaan KKN selama 30 hari (4 Agustus – 2 September 2025) di Pedukuhan Dabag 2, Kalurahan Plumbon, Temon, Kulon Progo (38 km dari kampus, 4 RT / 2 RW, 115 KK / 327 jiwa). Program merespons kebiasaan membakar sampah, rendahnya skrining kesehatan preventif dan pemahaman stunting, serta kebutuhan penataan data wilayah.",
      en: "As Team Leader of Group 27 (10 students across 8 majors), I coordinated a 30-day field program (August 4 – September 2, 2025) in Pedukuhan Dabag 2, Plumbon, Temon, Kulon Progo (38 km from campus, 4 RT / 2 RW, 115 households / 327 residents). Work addressed open waste burning, low preventive health screening and stunting awareness, and village administration gaps.",
    },
    methodology: {
      id: "Observasi lapangan dan wawancara bersama Kepala Dukuh Surahman (29 Juli 2025), lalu pelaksanaan program lintas 5 bidang (Kesehatan & Lingkungan, Ekonomi, Spiritualitas, Pendidikan & TI, Sosial) bersama kader Posyandu, PKK, Karang Taruna, puskesmas/bidan desa, dan perangkat kalurahan.",
      en: "Field observation and interviews with Hamlet Head Surahman (July 29, 2025), followed by execution across 5 domains (Health & Environment, Economy, Spirituality, Education & IT, Social Governance) partnering with Posyandu cadres, PKK, Karang Taruna, local health workers, and village officials.",
    },
    findings: {
      id: [
        "Kesehatan & lingkungan: cek kesehatan gratis (GDS, asam urat, tekanan darah), edukasi stroke + home visit lansia, PMT Posyandu Dahlia, sosialisasi PMS & TBC, poster laktasi, dan plang pemilahan sampah.",
        "Ekonomi & UMKM: praktik menabung botol bekas untuk anak-anak serta pendataan UMKM di wilayah Plumbon dan Sringkel.",
        "Tata kelola wilayah: pemasangan nomor rumah bersama Karang Taruna, pembuatan denah desa terbaru, serta pembaruan bagan struktur Dabag 2 dan Kalurahan Plumbon.",
        "Pendidikan & keagamaan: pendampingan TPA masjid, bimbingan belajar SD, senam rutin warga/PKK, dan perayaan 17 Agustus.",
        "Luaran arsip: laporan akhir 31 halaman di Digilib UNISA (ID 7323), kanal YouTube @kkn27kulonprogo, 3 artikel Medium, dan pengajuan HKI poster.",
      ],
      en: [
        "Health & environment: free screenings (blood glucose, uric acid, blood pressure), stroke counseling with elderly home visits, Posyandu Dahlia PMT, STI/TB sessions, lactation posters, and waste-sorting signs.",
        "Economy & MSMEs: hands-on bottle-bank saving workshop for children and an MSME census across Plumbon and Sringkel.",
        "Village governance: house numbering with Karang Taruna, updated hamlet map, and refreshed org charts for Dabag 2 and Kalurahan Plumbon.",
        "Education & community: mosque TPA mentoring, elementary tutoring, weekly community/PKK exercise, and Independence Day events.",
        "Archived outputs: 31-page Digilib UNISA report (ID 7323), YouTube channel @kkn27kulonprogo, 3 Medium stories, and HKI poster submission.",
      ],
    },
    authors:
      "Muhammad Luthfi Abdillah (Ketua), KKN Kelompok 27 (10 mahasiswa) · DPL: Farida Noor Rohmah",
    publishedDate: { id: "25 September 2025", en: "September 25, 2025" },
    keywords: [
      "KKN",
      "Pengabdian Masyarakat",
      "Kulon Progo",
      "Kesehatan Masyarakat",
      "Pemetaan Desa",
      "Literasi Keuangan",
    ],
    year: 2025,
    publicationType: "community",
    journal: "Repositori Digital Universitas 'Aisyiyah Yogyakarta (Digilib UNISA #7323)",
    detailImage: achievementAsset("achievements/kkn-dabag-2/banner.webp"),
    imagePosition: "50% 46%",
    scrimColor: "#0f2f2b",
    doiUrl: "https://digilib.unisayogya.ac.id/7323/",
    actionLabel: { id: "Lihat di Repositori", en: "View in Repository" },
  },

  // ===== Penghargaan (2) =====
  {
    id: 5,
    slug: "semi-finalis-proxocoris-2025",
    category: "award",
    awardType: "competition",
    title: "Top 10 Semi-Finalis Proxocoris International Competition 2025",
    description: {
      id: "Menembus Top 10 Semifinalist kategori Web Development pada Proxocoris International 2025 bersama Tim The Raid lewat aplikasi web chatbot triase kesehatan Healtisin.",
      en: "Reached Top 10 Semifinalist in Web Development at Proxocoris International 2025 with The Raid Team through Healtisin, an AI health-triage web application.",
    },
    abstract: {
      id: "Pada kompetisi PROXOCORIS International 2025 yang diselenggarakan Fakultas Ilmu Komputer Universitas Klabat (bermitra dengan ORIS, UVICS, Dicoding, dan Adproduks), Tim The Raid melaju hingga babak Top 10 Semifinalist kategori Web Development. Tim membangun Healtisin, aplikasi web skrining awal keluhan kesehatan berbasis Laravel, Python/Flask, dan NLP Hugging Face.",
      en: "At PROXOCORIS International 2025 hosted by the Faculty of Computer Science, Universitas Klabat (with ORIS, UVICS, Dicoding, and Adproduks), The Raid Team advanced to Top 10 Semifinalist in Web Development. The team built Healtisin, a web-based health-triage chatbot powered by Laravel, Python/Flask, and Hugging Face NLP.",
    },
    methodology: {
      id: "Berperan sebagai AI & Full-Stack Developer bersama 3 rekan di Tim The Raid. Membangun integrasi layanan NLP (Hugging Face + Flask) ke backend Laravel untuk klasifikasi urgensi keluhan, riwayat percakapan pasien, rekomendasi rujukan fasilitas kesehatan, serta alur checkout Midtrans.",
      en: "Served as AI & Full-Stack Developer alongside 3 teammates in The Raid Team. Integrated a Hugging Face + Flask NLP service into a Laravel backend supporting urgency classification, conversation history, healthcare facility referrals, and Midtrans checkout.",
    },
    findings: {
      id: [
        "Peringkat Top 10 Semifinalist kategori Web Development pada PROXOCORIS International 2025.",
        "Tim The Raid: M. Ilham Wahyudi, Miftahur Rizqy, Muhammad Luthfi Abdillah, dan Dimas Edwin Saputra.",
        "Disertai Certificate of Recognition (No. PRC/SEM/MTMzLlBSQy9TRU1JL0lWLzIwMjU) dan Certificate of Appreciation (No. PRC/PAR/MTgwLlBSQy9QQVIvSVYvMjAyNQ).",
        "Ditandatangani oleh Aiko H. Lasut (Head Officer), Andrew T. Liem Ph.D (Dean of Faculty of Computer Science), dan Stenly R. Pungus Ph.D (Main Advisor).",
      ],
      en: [
        "Ranked Top 10 Semifinalist in Web Development at PROXOCORIS International 2025.",
        "The Raid Team: M. Ilham Wahyudi, Miftahur Rizqy, Muhammad Luthfi Abdillah, and Dimas Edwin Saputra.",
        "Backed by Certificate of Recognition (No. PRC/SEM/MTMzLlBSQy9TRU1JL0lWLzIwMjU) and Certificate of Appreciation (No. PRC/PAR/MTgwLlBSQy9QQVIvSVYvMjAyNQ).",
        "Signed by Aiko H. Lasut (Head Officer), Andrew T. Liem Ph.D (Dean of Faculty of Computer Science), and Stenly R. Pungus Ph.D (Main Advisor).",
      ],
    },
    authors:
      "Tim The Raid (M. Ilham Wahyudi, Miftahur Rizqy, Muhammad Luthfi Abdillah, Dimas Edwin Saputra)",
    publishedDate: { id: "April 2025", en: "April 2025" },
    keywords: [
      "Top 10 Semifinalist",
      "Web Development",
      "Proxocoris 2025",
      "Healtisin",
      "Laravel & NLP",
    ],
    year: 2025,
    issuer: "Universitas Klabat",
    detailImage: achievementAsset("achievements/semi-finalis-proxocoris-2025/banner.webp"),
    imagePosition: "50% 48%",
    scrimColor: "#2c2e30",
    certificateUrl: achievementAsset("certificates/proxocoris-2025/proxocoris-2025.pdf"),
    certificates: [
      {
        src: achievementAsset("certificates/proxocoris-2025/semifinalist.webp"),
        caption: {
          id: "Certificate of Recognition — Top 10 Semifinalist (Web Development)",
          en: "Certificate of Recognition — Top 10 Semifinalist (Web Development)",
        },
      },
      {
        src: achievementAsset("certificates/proxocoris-2025/appreciation.webp"),
        caption: {
          id: "Certificate of Appreciation — PROXOCORIS International 2025",
          en: "Certificate of Appreciation — PROXOCORIS International 2025",
        },
      },
    ],
  },
  {
    id: 6,
    slug: "mahasiswa-berprestasi-2024",
    category: "award",
    awardType: "academic",
    title: "Mahasiswa Berprestasi Program Studi Teknologi Informasi 2024",
    description: {
      id: "Penghargaan Mahasiswa Berprestasi Program Studi Teknologi Informasi UNISA Yogyakarta atas capaian akademik (IPK 3,83/4,00), publikasi, dan proyek teknologi terapan.",
      en: "Outstanding Student award from the Information Technology Program, UNISA Yogyakarta, recognizing a 3.83/4.00 GPA, publications, and applied software work.",
    },
    abstract: {
      id: "Penghargaan tingkat program studi dari Program Studi Teknologi Informasi, Universitas 'Aisyiyah Yogyakarta pada 2024. Penetapan didasarkan pada konsistensi prestasi akademik, rekam jejak pengembangan perangkat lunak terapan di domain layanan kesehatan dan pendidikan, serta keaktifan pada publikasi ilmiah dan pengabdian masyarakat.",
      en: "Program-level honor awarded by the Information Technology Program, Universitas 'Aisyiyah Yogyakarta in 2024. Recognizes sustained academic performance, applied software engineering across healthcare and education domains, and active research and community outreach.",
    },
    findings: {
      id: [
        "Konsistensi capaian akademik pada Program Studi Teknologi Informasi (IPK 3,83/4,00).",
        "Mengembangkan sistem web, mobile, dan data terapan bagi mitra rumah sakit, puskesmas, serta sekolah.",
        "Aktif dalam publikasi ilmiah, riset hibah BIMA, dan program pemberdayaan masyarakat.",
      ],
      en: [
        "Sustained academic standing in the Information Technology Program (GPA 3.83/4.00).",
        "Built applied web, mobile, and data software for hospital, community clinic, and school partners.",
        "Active across peer-reviewed publications, BIMA-funded research, and community empowerment programs.",
      ],
    },
    authors: "Muhammad Luthfi Abdillah",
    keywords: ["Mawapres", "IPK 3.83", "Teknologi Informasi", "UNISA Yogyakarta"],
    year: 2024,
    issuer: "Universitas 'Aisyiyah Yogyakarta",
    detailImage: achievementAsset("achievements/mahasiswa-berprestasi-2024/banner.webp"),
    imagePosition: "50% 48%",
    scrimColor: "#1d1f21",
  },
];
