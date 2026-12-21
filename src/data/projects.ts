export type ProjectCategory = "web" | "mobile" | "uiux" | "app" | "extension";
export type ProjectType = "internship" | "freelance" | "personal" | "competition" | "academic";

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
  screenshots?: ProjectScreenshot[];
  demoUrl?: string;
  repoUrl?: string;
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
    status: { id: "Online (Internal)", en: "Online (Internal)" },
    shortDesc: {
      id: "Sistem informasi manajemen untuk digitalisasi proses medical check-up pegawai rumah sakit.",
      en: "A management information system digitizing hospital staff medical check-up workflows.",
    },
    overview: {
      id: "Sistem MCU merupakan satu dari tiga sistem operasional yang didigitalisasi di RS AMC Muhammadiyah Yogyakarta. Sistem ini mencatat riwayat MCU pegawai, menyimpan hasil pemeriksaan secara terstruktur, dan memudahkan tim HR serta kesehatan kerja memantau kondisi pegawai.",
      en: "The MCU system was one of three operational systems digitized at RS AMC Muhammadiyah Yogyakarta. It records employee MCU history, stores examination results in a structured format, and helps HR and occupational health teams monitor staff health.",
    },
    challenges: {
      id: "Tantangan terbesarnya adalah memetakan alur kerja MCU manual ke struktur data digital yang tetap memenuhi standar dokumentasi rumah sakit. Tim mewawancarai staf terkait untuk memahami format asli, lalu merancang skema database yang mencakup seluruh data penting.",
      en: "The biggest challenge was mapping the manual MCU workflow into a digital data structure that complied with hospital documentation standards. The team interviewed staff to understand the original format, then designed a schema capturing all essential fields.",
    },
    lessons: {
      id: "Digitalisasi proses administrasi kesehatan menuntut validasi data yang ketat tanpa mengganggu alur kerja staf yang sudah berjalan.",
      en: "Digitizing healthcare administration requires strict data validation while respecting existing staff workflows.",
    },
    techStack: ["CodeIgniter", "PHP", "MySQL", "Bootstrap", "jQuery"],
    features: {
      id: [
        "Pencatatan riwayat medical check-up pegawai",
        "Input & penyimpanan hasil pemeriksaan",
        "Pencarian & filter data pegawai per periode MCU",
        "Export laporan hasil MCU",
        "Manajemen akses berbasis role",
      ],
      en: [
        "Employee medical check-up history recording",
        "Examination result input & storage",
        "Search & filter employee data by MCU period",
        "MCU report export",
        "Role-based access management",
      ],
    },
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
    status: { id: "Online (Internal)", en: "Online (Internal)" },
    shortDesc: {
      id: "Sistem pengajuan dan pengelolaan cuti pegawai digital dengan tingkat keberhasilan 100% pada black-box testing.",
      en: "A digital leave request and management system achieving a 100% pass rate in black-box testing.",
    },
    overview: {
      id: "SIM Cuti Pegawai memungkinkan pegawai mengajukan cuti secara online dengan alur persetujuan berjenjang dari atasan langsung hingga HR, menggantikan formulir fisik yang sebelumnya manual.",
      en: "The Employee Leave System lets staff submit leave requests online with tiered approval from direct supervisors to HR, replacing manual paper forms.",
    },
    challenges: {
      id: "Merancang alur persetujuan berjenjang yang fleksibel mengikuti struktur organisasi rumah sakit yang kompleks. Tim menyelesaikannya dengan state machine sederhana dan notifikasi otomatis di setiap perubahan status.",
      en: "Designing a flexible tiered approval flow matching the hospital's complex organizational structure. We solved this with a simple state machine and automatic notifications on every status change.",
    },
    lessons: {
      id: "Membangun alur approval berjenjang menegaskan pentingnya pengujian fungsional menyeluruh sebelum sistem dirilis ke lingkungan produksi.",
      en: "Building tiered approval workflows underscored the importance of thorough functional testing before production release.",
    },
    techStack: ["CodeIgniter", "PHP", "MySQL", "Bootstrap", "jQuery"],
    features: {
      id: [
        "Pengajuan cuti online oleh pegawai",
        "Alur approval berjenjang (atasan → HR)",
        "Notifikasi status pengajuan cuti",
        "Riwayat & rekap cuti pegawai per periode",
        "100% pass rate pada pengujian fungsional (black-box)",
      ],
      en: [
        "Online leave request by employees",
        "Tiered approval flow (supervisor → HR)",
        "Leave status notifications",
        "Leave history & recap per period",
        "100% pass rate on black-box functional testing",
      ],
    },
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
    status: { id: "Online (Internal)", en: "Online (Internal)" },
    shortDesc: {
      id: "Sistem presensi pegawai dengan validasi face capture dan GPS untuk akurasi kehadiran.",
      en: "A hospital staff attendance system with face capture and GPS validation for attendance accuracy.",
    },
    overview: {
      id: "SIM Presensi menggantikan sistem manual/fingerprint konvensional dengan validasi ganda: pengambilan foto wajah dan verifikasi lokasi GPS saat check-in/check-out, mencegah kecurangan presensi (titip absen).",
      en: "The Employee Attendance System replaces conventional manual/fingerprint attendance with dual validation: face capture and GPS location verification during check-in/check-out, preventing buddy punching.",
    },
    challenges: {
      id: "Memastikan proses pengambilan foto dan validasi lokasi berjalan cepat tanpa membebani perangkat pegawai yang bervariasi. Tim mengoptimalkan ukuran capture dan menerapkan toleransi radius GPS yang wajar.",
      en: "Ensuring photo capture and location validation ran quickly without overburdening varied employee devices. The team optimized capture size and applied a reasonable GPS radius tolerance.",
    },
    lessons: {
      id: "Mengimplementasikan validasi biometrik dan geolokasi menuntut keseimbangan antara keamanan sistem dan kemudahan pengguna.",
      en: "Implementing biometric and geolocation checks requires balancing system security with end-user convenience.",
    },
    techStack: ["CodeIgniter", "PHP", "MySQL", "Bootstrap", "Geolocation API", "Face Capture"],
    features: {
      id: [
        "Presensi dengan validasi face capture",
        "Validasi lokasi check-in/check-out via GPS",
        "Rekap kehadiran harian & bulanan",
        "Deteksi anomali presensi (lokasi di luar radius)",
        "Dashboard monitoring kehadiran untuk HR",
      ],
      en: [
        "Attendance with face capture validation",
        "GPS-based check-in/check-out location validation",
        "Daily & monthly attendance recap",
        "Attendance anomaly detection (out-of-radius)",
        "HR attendance monitoring dashboard",
      ],
    },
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
      id: "Chatbot kesehatan berbasis AI untuk skrining awal keluhan; Semi-Finalis Proxocoris International Competition 2025.",
      en: "An AI-powered health chatbot for initial complaint screening; Semi-Finalist at Proxocoris International Competition 2025.",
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
    techStack: ["Python", "NLP", "Hugging Face", "Flask", "Streamlit"],
    features: {
      id: [
        "Chatbot skrining keluhan kesehatan berbasis NLP",
        "Klasifikasi tingkat urgensi keluhan",
        "Rekomendasi tindak lanjut & rujukan fasilitas kesehatan",
        "Riwayat percakapan pengguna",
        "Antarmuka chat interaktif",
      ],
      en: [
        "NLP-based health complaint screening chatbot",
        "Complaint urgency classification",
        "Follow-up & healthcare facility referral recommendations",
        "User conversation history",
        "Interactive chat interface",
      ],
    },
  },
  {
    id: 6,
    slug: "spmb",
    title: "SPMB (Sistem Penerimaan Murid Baru)",
    category: "web",
    subcategories: ["Business", "Education", "SaaS"],
    type: "freelance",
    partner: "Life Media (PT Sarana Insan Muda Selaras)",
    role: { id: "Freelance Full-Stack Developer", en: "Freelance Full-Stack Developer" },
    period: "Mei 2025 – Juni 2025",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Portal SaaS pendaftaran murid baru siap pakai untuk berbagai institusi pendidikan.",
      en: "A ready-to-use SaaS admissions portal for various educational institutions.",
    },
    overview: {
      id: "SPMB dirancang sebagai platform SaaS siap pakai untuk sekolah dan institusi pendidikan. Setiap institusi dapat mengelola periode pendaftaran, jalur seleksi, dan publikasi lewat CMS terpusat, lengkap dengan ekspor laporan otomatis.",
      en: "SPMB is a reusable SaaS platform for schools and educational institutions. Each institution manages registration periods, selection tracks, and publishing via a centralized CMS, with automated report exports.",
    },
    challenges: {
      id: "Merancang arsitektur multi-tenant sederhana agar satu basis kode dapat melayani banyak institusi dengan konfigurasi berbeda. Solusinya adalah skema database berbasis tenant/institution_id serta panel konfigurasi dinamis.",
      en: "Designing a simple multi-tenant architecture so one codebase could serve multiple institutions with distinct configurations. Solved with a tenant/institution_id schema and a dynamic admin configuration panel.",
    },
    lessons: {
      id: "Membangun produk SaaS multi-klien menuntut arsitektur yang skalabel dan konfigurasi yang fleksibel.",
      en: "Building a multi-client SaaS product requires a scalable architecture and flexible configuration.",
    },
    techStack: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery", "DomPDF"],
    features: {
      id: [
        "Pendaftaran online murid baru",
        "CMS terpusat untuk konten institusi",
        "Manajemen jalur seleksi & periode pendaftaran",
        "Pelaporan otomatis (export PDF/Excel)",
        "Dashboard admin multi-institusi",
      ],
      en: [
        "Online new student registration",
        "Centralized CMS for institution content",
        "Selection track & registration period management",
        "Automated reporting (PDF/Excel export)",
        "Multi-institution admin dashboard",
      ],
    },
  },
  {
    id: 7,
    slug: "sdit-luqman",
    title: "Website Profil SDIT Luqman Al Hakim",
    category: "web",
    subcategories: ["Business", "Education"],
    type: "freelance",
    partner: "SDIT Luqman Al Hakim",
    role: { id: "Freelance Full-Stack Developer", en: "Freelance Full-Stack Developer" },
    period: "Jul 2025 – Agu 2025",
    status: { id: "Online", en: "Online" },
    shortDesc: {
      id: "Website profil sekolah dengan CMS mandiri untuk staf nonteknis.",
      en: "A school profile website with a self-service CMS for non-technical staff.",
    },
    overview: {
      id: "Website ini memberikan identitas digital bagi SDIT Luqman Al Hakim, menampilkan profil, berita, pendaftaran, dan galeri. CMS dirancang dengan antarmuka sederhana agar staf nonteknis dapat memperbarui konten secara rutin.",
      en: "The website provides a digital identity for SDIT Luqman Al Hakim, showing profile, news, admissions, and gallery. The CMS is designed with a simple interface so non-technical staff can update content regularly.",
    },
    challenges: {
      id: "Merancang antarmuka CMS yang benar-benar intuitif bagi staf nonteknis. Saya menyederhanakan formulir input, menyediakan pratinjau langsung, dan mengadakan sesi pelatihan singkat.",
      en: "Designing a CMS interface truly intuitive for non-technical staff. I simplified input forms, added live previews, and ran a brief onboarding session.",
    },
    lessons: {
      id: "Empati terhadap pengguna nonteknis dan pendampingan pascarilis sama pentingnya dengan kelengkapan fitur teknis.",
      en: "Empathy for non-technical users and post-launch onboarding matter just as much as technical features.",
    },
    techStack: ["Laravel", "PHP", "MySQL", "Bootstrap", "TinyMCE"],
    features: {
      id: [
        "CMS mandiri untuk staf nonteknis",
        "Manajemen berita & kegiatan sekolah",
        "Galeri foto & informasi pendaftaran",
        "Halaman profil & visi-misi sekolah",
        "Preview konten sebelum publikasi",
      ],
      en: [
        "Self-service CMS for non-technical staff",
        "School news & activity management",
        "Photo gallery & admissions information",
        "School profile & vision-mission pages",
        "Content preview before publishing",
      ],
    },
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
  },
  {
    id: 12,
    slug: "preeklamsia-prediction",
    title: "Sistem Prediksi Preeklamsia & Eklamsia",
    category: "web",
    subcategories: ["Healthcare", "Medical", "Machine Learning"],
    type: "academic",
    partner: "-",
    role: {
      id: "Full-Stack Developer & Data Scientist",
      en: "Full-Stack Developer & Data Scientist",
    },
    period: "2024/2025",
    status: { id: "Archived", en: "Archived" },
    shortDesc: {
      id: "Sistem Django untuk memprediksi risiko preeklamsia-eklamsia ibu hamil dengan Logistic Regression.",
      en: "A Django system predicting preeclampsia-eclampsia risk in pregnant women using Logistic Regression.",
    },
    overview: {
      id: "Membantu tenaga medis mendeteksi dini risiko preeklamsia dan eklamsia berdasarkan data klinis seperti tekanan darah, riwayat kehamilan, dan hasil lab. Data input melalui form Django diproses model Logistic Regression untuk menghasilkan skor risiko.",
      en: "Helps medical staff screen for preeclampsia-eclampsia risk using clinical data such as blood pressure, pregnancy history, and lab results. Django form inputs run through a Logistic Regression model to generate a risk score.",
    },
    challenges: {
      id: "Dataset medis terbatas dan tidak seimbang (jumlah kasus positif jauh lebih sedikit). Saya menerapkan resampling dan memprioritaskan metrik precision-recall ketimbang akurasi semata.",
      en: "Limited, imbalanced medical dataset. I applied resampling and prioritized precision-recall metrics over raw accuracy.",
    },
    lessons: {
      id: "Dalam domain medis, menangani data yang tidak seimbang dan menjaga interpretabilitas model sama pentingnya dengan akurasi prediksi.",
      en: "In medical ML, handling imbalanced datasets and keeping models interpretable are just as critical as predictive accuracy.",
    },
    techStack: [
      "Django",
      "Python",
      "scikit-learn",
      "Logistic Regression",
      "PostgreSQL",
      "Bootstrap",
    ],
    features: {
      id: [
        "Input data klinis pasien",
        "Prediksi skor risiko preeklamsia-eklamsia",
        "Riwayat prediksi per pasien",
        "Visualisasi faktor risiko dominan",
        "Dashboard untuk tenaga medis",
      ],
      en: [
        "Patient clinical data input",
        "Preeclampsia-eclampsia risk score prediction",
        "Per-patient prediction history",
        "Dominant risk factor visualization",
        "Medical staff dashboard",
      ],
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
    techStack: ["Python", "scikit-learn", "TensorFlow/Keras", "Streamlit", "Pandas", "Sastrawi"],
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
  },
  {
    id: 20,
    slug: "satuamc",
    title: "SatuAMC",
    category: "mobile",
    subcategories: ["Healthcare", "Business"],
    type: "internship",
    partner: "RS AMC Muhammadiyah Yogyakarta",
    role: { id: "Full-Stack Developer Intern", en: "Full-Stack Developer Intern" },
    period: "Okt 2024 – Jan 2025",
    status: { id: "Online (Internal)", en: "Online (Internal)" },
    shortDesc: {
      id: "Aplikasi mobile-first untuk mendukung digitalisasi 3 sistem operasional RS AMC (MCU, Cuti, Presensi).",
      en: "A mobile-first companion app for RS AMC's three operational systems (MCU, Leave, Attendance).",
    },
    overview: {
      id: "SatuAMC adalah aplikasi mobile pendamping tiga sistem web operasional rumah sakit. Fokus utama adalah presensi mobile dengan validasi face capture dan GPS agar pegawai dapat mengakses layanan langsung dari smartphone.",
      en: "SatuAMC is a mobile companion to three hospital web systems. Main focus: mobile attendance with face capture and GPS so employees access services directly from smartphones.",
    },
    challenges: {
      id: "Mengintegrasikan tiga backend berbeda ke satu aplikasi mobile ringan dan responsif, serta memastikan face capture lancar di berbagai perangkat Android. Solusinya: Flutter cross-platform dengan pemanggilan REST API yang dioptimalkan.",
      en: "Integrating three backends into one lightweight, responsive mobile app while ensuring smooth face capture across Android devices. Solution: Flutter cross-platform with optimized REST API calls.",
    },
    lessons: {
      id: "Pengembangan mobile-first untuk enterprise (RS), optimasi performa lintas perangkat, dan integrasi API multi-sistem.",
      en: "Mobile-first development for enterprise (hospitals), cross-device performance optimization, and multi-system API integration.",
    },
    techStack: ["Flutter", "Dart", "REST API", "Geolocation", "Camera/Face Capture"],
    features: {
      id: [
        "Presensi mobile dengan face capture & validasi GPS",
        "Pengajuan cuti langsung dari mobile",
        "Akses riwayat MCU pegawai",
        "Notifikasi status pengajuan",
        "Antarmuka mobile-first ringan & responsif",
      ],
      en: [
        "Mobile attendance with face capture & GPS validation",
        "Mobile leave request",
        "Employee MCU history access",
        "Request status notifications",
        "Lightweight, responsive mobile-first UI",
      ],
    },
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
    image: projectAsset("projects/mimik-plus/hero-banner.jpg"),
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
    image: projectAsset("projects/qando/hero-banner.png"),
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
