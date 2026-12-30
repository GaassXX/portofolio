import type {
  Experience,
  Profile,
  Project,
  ProjectStatus,
} from "@/types/database";

export type Locale = "en" | "id";

export const DEFAULT_LOCALE: Locale = "id";
export const LOCALE_STORAGE_KEY = "portfolio-locale";

export const UI_TRANSLATIONS = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
      downloadCv: "Download CV",
      toggleMenu: "Toggle menu",
      switchLanguage: "Switch language",
    },
    footer: {
      eyebrow: "Get In Touch",
      heading: "Let's Build Reliable Software Together",
      description:
        "Open for full-stack web project collaborations, information system development, as well as software engineering job and internship opportunities.",
      sendMessage: "Send Message",
      rightsReserved: "All rights reserved.",
    },
    hero: {
      greeting: "Hello, I'm",
      viewProjects: "View My Projects",
      contactMe: "Contact Me",
      aboutEyebrow: "About Me",
      aboutHeading: "Building Better Digital Solutions",
      major: "Informatics Engineering",
      yearsLearning: "Years Learning",
      projects: "Projects",
      passion: "Passion",
    },
    skills: {
      heading: "My Skills",
      subtitle: "Technologies I work with:",
    },
    home: {
      projectsEyebrow: "Portfolio",
      projectsHeading: "My Projects",
      projectsSubtitle:
        "Selected production builds, system architecture case studies, and full-stack engineering applications.",
      viewAllProjects: "View All Projects",
      experienceEyebrow: "Journey",
      experienceHeading: "Experience & Education",
      experienceSubtitle:
        "Track record across full-stack software development, internships, and academic engineering roles.",
      fullTimeline: "Full Timeline",
    },
    about: {
      major: "Informatics Engineering",
      titleStart: "About",
      titleAccent: "Me",
      subtitle:
        "Building Better Digital Solutions — engineering background, software development skills, and the technology stack I use.",
      yearsLearning: "Years Learning",
      projects: "Projects",
      passion: "Passion",
      profileNarrative: "Profile Narrative",
      downloadCv: "Download CV",
      cvPending: "CV Pending Upload",
      proficiencyEyebrow: "Proficiency",
      proficiencyHeading: "Core Engineering Domains",
      techStackEyebrow: "Tech Stack",
      techStackHeading: "Technologies I Work With",
      items: "items",
      educationEyebrow: "Education",
      educationHeading: "University & Academic Profile",
      universityName: "Universitas Esa Unggul",
      universityLocation: "Tangerang, Banten",
      degreeTitle: "Bachelor of Informatics Engineering (B.Sc.)",
      studyPeriod: "2024 — Present",
      semesterBadge: "Active · 5th Semester",
      gpaBadge: "GPA 3.67 / 4.00",
      courseworkLabel: "Relevant Coursework",
      coursework: [
        "Database Systems",
        "Computer Networking",
        "Web Programming",
        "Software Development",
      ],
      achievementLabel: "Campus Achievement",
      achievementText:
        "1st Place Winner — PAS Project Festival (Software Engineering, OOP & Database Systems), January 2026",
    },
    projects: {
      eyebrow: "Portfolio Archive",
      titleStart: "My",
      titleAccent: "Projects",
      subtitle:
        "Complete archive of software projects with problem analysis, system architecture, implementation progress, and documentation reports.",
      filterAll: "All",
      status: {
        planning: "Planning",
        in_progress: "In Progress",
        completed: "Completed",
      } as Record<ProjectStatus, string>,
      finalProject: "Final Project",
      progress: "Progress",
      searchPlaceholder: "Search projects or tech stack...",
      searchAriaLabel: "Search projects",
      clearSearch: "Clear search",
      showing: "Showing",
      of: "of",
      projectsWord: "projects",
      filterPrefix: "Filter:",
      emptyTitle: "No matching projects found",
      emptyDescription:
        "Try resetting the status filter or clearing your search query.",
      resetFilters: "Reset Filters",
      backToProjects: "Back to Projects",
      implementationProgress: "Implementation Progress",
      liveDeployment: "Live Deployment",
      sourceRepository: "Source Repository",
      pdfReport: "PDF Report",
      techStackLabel: "Tech Stack:",
      overviewSection: "01. Project Overview",
      problemSection: "02. Problem Analysis",
      problemEmpty: "Problem analysis documentation has not been added yet.",
      solutionSection: "03. Proposed Solution",
      solutionEmpty: "Proposed solution documentation has not been added yet.",
      featuresSection: "04. Key Features",
      modulesWord: "modules",
      featuresEmpty: "No feature checklist entries listed yet.",
      diagramsSection: "05. System Architecture Diagrams",
      diagramsHeading: "Flowchart, ERD & Use Case",
      diagramFlowchart: "System Flowchart",
      diagramErd: "Entity Relationship Diagram (ERD)",
      diagramUseCase: "Use Case Diagram",
      diagramsEmpty:
        "Architecture diagrams (Flowchart, ERD, Use Case) have not been uploaded for this project yet.",
      clickInspect: "Click to inspect fullscreen",
      notFoundEyebrow: "404 — Not Found",
      notFoundTitle: "Project Not Found",
      notFoundDescription:
        "The project you are looking for could not be found or has been removed.",
    },
    experience: {
      eyebrow: "Journey & Track Record",
      titleStart: "Experience &",
      titleAccent: "Education",
      subtitle:
        "Track record of software development experience, industry internships, as well as academic and laboratory assistant roles.",
      tabAll: "All",
      tabWork: "Work & Internships",
      tabAcademic: "Academic & Leadership",
      badgeWorkShort: "Work",
      badgeAcademicShort: "Academic",
      badgeWorkLong: "Work & Internship",
      badgeAcademicLong: "Academic & Leadership",
      emptyTimeline: "No experience records published yet.",
      emptyCategory: "No entries found for this category.",
    },
    contact: {
      eyebrow: "Get In Touch",
      titleStart: "Contact",
      titleAccent: "Me",
      subtitle:
        "Reach out for full-stack web project collaborations, system discussions, or job and internship opportunities.",
      primaryEmail: "Primary Email",
      copy: "Copy",
      copied: "Copied",
      whatsappSubtitle: "Direct Message",
      githubSubtitle: "Source Repositories",
      linkedinSubtitle: "Professional Profile",
      instagramSubtitle: "Social Updates",
      locationLabel: "Location",
      responseTimeLabel: "Response Time",
      responseTimeValue: "Typically responds within 24 hours (WIB / UTC+7)",
      formEyebrow: "Direct Inquiry",
      formHeading: "Send a Message",
      nameLabel: "Name",
      namePlaceholder: "Full name or company",
      emailLabel: "Email",
      emailPlaceholder: "name@company.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "Project collaboration, internship, or inquiry",
      messageLabel: "Message",
      messagePlaceholder:
        "Write your message, project details, or inquiry here...",
      openEmailApp: "Open in Email App",
      chatWhatsApp: "Chat via WhatsApp",
      sending: "Sending...",
      sendMessage: "Send Message",
    },
  },
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      skills: "Keahlian",
      experience: "Pengalaman",
      contact: "Kontak",
      downloadCv: "Unduh CV",
      toggleMenu: "Buka menu",
      switchLanguage: "Ganti bahasa",
    },
    footer: {
      eyebrow: "Hubungi Saya",
      heading: "Mari Bangun Perangkat Lunak Andal Bersama",
      description:
        "Terbuka untuk kolaborasi proyek web full-stack, pengembangan sistem informasi, maupun peluang kerja dan magang software engineering.",
      sendMessage: "Kirim Pesan",
      rightsReserved: "Hak cipta dilindungi.",
    },
    hero: {
      greeting: "Halo, Saya",
      viewProjects: "Lihat Proyek Saya",
      contactMe: "Hubungi Saya",
      aboutEyebrow: "Tentang Saya",
      aboutHeading: "Membangun Solusi Digital yang Lebih Baik",
      major: "Teknik Informatika",
      yearsLearning: "Tahun Belajar",
      projects: "Proyek",
      passion: "Dedikasi",
    },
    skills: {
      heading: "Keahlian Saya",
      subtitle: "Teknologi yang saya gunakan:",
    },
    home: {
      projectsEyebrow: "Portofolio",
      projectsHeading: "Proyek Saya",
      projectsSubtitle:
        "Pilihan proyek produksi, studi kasus arsitektur sistem, serta aplikasi rekayasa perangkat lunak full-stack.",
      viewAllProjects: "Lihat Semua Proyek",
      experienceEyebrow: "Perjalanan",
      experienceHeading: "Pengalaman & Pendidikan",
      experienceSubtitle:
        "Rekam jejak dalam pengembangan perangkat lunak full-stack, magang industri, serta peran akademik.",
      fullTimeline: "Linimasa Lengkap",
    },
    about: {
      major: "Teknik Informatika",
      titleStart: "Tentang",
      titleAccent: "Saya",
      subtitle:
        "Membangun Solusi Digital yang Lebih Baik — latar belakang teknis, keahlian rekayasa perangkat lunak, serta stack teknologi yang digunakan.",
      yearsLearning: "Tahun Belajar",
      projects: "Proyek",
      passion: "Dedikasi",
      profileNarrative: "Profil Singkat",
      downloadCv: "Unduh CV",
      cvPending: "CV Belum Diunggah",
      proficiencyEyebrow: "Tingkat Keahlian",
      proficiencyHeading: "Bidang Rekayasa Utama",
      techStackEyebrow: "Teknologi",
      techStackHeading: "Teknologi yang Saya Gunakan",
      items: "item",
      educationEyebrow: "Pendidikan",
      educationHeading: "Universitas & Profil Akademik",
      universityName: "Universitas Esa Unggul",
      universityLocation: "Tangerang, Banten",
      degreeTitle: "S1 Teknik Informatika",
      studyPeriod: "2024 — Sekarang",
      semesterBadge: "Mahasiswa Aktif · Semester 5",
      gpaBadge: "IPK 3,67 / 4,00",
      courseworkLabel: "Mata Kuliah Relevan",
      coursework: [
        "Basis Data",
        "Jaringan Komputer",
        "Pemrograman Web",
        "Pengembangan Perangkat Lunak",
      ],
      achievementLabel: "Prestasi Kampus",
      achievementText:
        "Juara 1 Project Festival PAS (Rekayasa Perangkat Lunak, PBO & Basis Data), Januari 2026",
    },
    projects: {
      eyebrow: "Arsip Portofolio",
      titleStart: "Proyek",
      titleAccent: "Saya",
      subtitle:
        "Arsip lengkap proyek perangkat lunak beserta analisis masalah, arsitektur sistem, progres pengerjaan, dan laporan dokumentasi.",
      filterAll: "Semua",
      status: {
        planning: "Perencanaan",
        in_progress: "Sedang Dikerjakan",
        completed: "Selesai",
      } as Record<ProjectStatus, string>,
      finalProject: "Proyek Akhir",
      progress: "Progres",
      searchPlaceholder: "Cari proyek atau teknologi...",
      searchAriaLabel: "Cari proyek",
      clearSearch: "Hapus pencarian",
      showing: "Menampilkan",
      of: "dari",
      projectsWord: "proyek",
      filterPrefix: "Filter:",
      emptyTitle: "Tidak ada proyek yang cocok",
      emptyDescription:
        "Coba atur ulang filter status atau hapus kata kunci pencarian Anda.",
      resetFilters: "Reset Filter",
      backToProjects: "Kembali ke Proyek",
      implementationProgress: "Progres Implementasi",
      liveDeployment: "Demo Langsung",
      sourceRepository: "Repositori Kode",
      pdfReport: "Laporan PDF",
      techStackLabel: "Teknologi:",
      overviewSection: "01. Ringkasan Proyek",
      problemSection: "02. Analisis Masalah",
      problemEmpty: "Dokumentasi analisis masalah belum ditambahkan.",
      solutionSection: "03. Solusi yang Diusulkan",
      solutionEmpty: "Dokumentasi solusi yang diusulkan belum ditambahkan.",
      featuresSection: "04. Fitur Utama",
      modulesWord: "modul",
      featuresEmpty: "Belum ada daftar fitur yang dicantumkan.",
      diagramsSection: "05. Diagram Arsitektur Sistem",
      diagramsHeading: "Flowchart, ERD & Use Case",
      diagramFlowchart: "Flowchart Sistem",
      diagramErd: "Diagram Relasi Entitas (ERD)",
      diagramUseCase: "Diagram Use Case",
      diagramsEmpty:
        "Diagram arsitektur (Flowchart, ERD, Use Case) belum diunggah untuk proyek ini.",
      clickInspect: "Klik untuk melihat layar penuh",
      notFoundEyebrow: "404 — Tidak Ditemukan",
      notFoundTitle: "Proyek Tidak Ditemukan",
      notFoundDescription:
        "Slug proyek yang Anda cari tidak ditemukan atau telah dihapus.",
    },
    experience: {
      eyebrow: "Perjalanan & Rekam Jejak",
      titleStart: "Pengalaman &",
      titleAccent: "Pendidikan",
      subtitle:
        "Riwayat pengalaman pengembangan perangkat lunak, magang industri, serta peran akademik dan asisten laboratorium.",
      tabAll: "Semua",
      tabWork: "Kerja & Magang",
      tabAcademic: "Akademik & Kepemimpinan",
      badgeWorkShort: "Kerja",
      badgeAcademicShort: "Akademik",
      badgeWorkLong: "Kerja & Magang",
      badgeAcademicLong: "Akademik & Kepemimpinan",
      emptyTimeline: "Belum ada data pengalaman yang dipublikasikan.",
      emptyCategory: "Tidak ada entri untuk kategori ini.",
    },
    contact: {
      eyebrow: "Hubungi Saya",
      titleStart: "Hubungi",
      titleAccent: "Saya",
      subtitle:
        "Hubungi saya untuk kolaborasi proyek web full-stack, diskusi sistem, maupun peluang kerja dan magang.",
      primaryEmail: "Email Utama",
      copy: "Salin",
      copied: "Tersalin",
      whatsappSubtitle: "Pesan Langsung",
      githubSubtitle: "Repositori Kode",
      linkedinSubtitle: "Profil Profesional",
      instagramSubtitle: "Aktivitas Sosial",
      locationLabel: "Lokasi",
      responseTimeLabel: "Waktu Respons",
      responseTimeValue: "Biasanya merespons dalam 24 jam (WIB / UTC+7)",
      formEyebrow: "Pesan Langsung",
      formHeading: "Kirim Pesan",
      nameLabel: "Nama",
      namePlaceholder: "Nama lengkap atau perusahaan",
      emailLabel: "Email",
      emailPlaceholder: "nama@perusahaan.com",
      subjectLabel: "Subjek",
      subjectPlaceholder: "Kolaborasi proyek, magang, atau pertanyaan",
      messageLabel: "Pesan",
      messagePlaceholder:
        "Tuliskan pesan, detail proyek, atau pertanyaan Anda di sini...",
      openEmailApp: "Buka di Aplikasi Email",
      chatWhatsApp: "Chat lewat WhatsApp",
      sending: "Mengirim...",
      sendMessage: "Kirim Pesan",
    },
  },
} as const;

export type UITranslations = (typeof UI_TRANSLATIONS)[Locale];

const PROFILE_CONTENT_EN = {
  tagline: "Full Stack Developer | Informatics Student",
  bio: "Informatics Engineering student experienced in building full-stack web apps, modern mobile applications, REST APIs, relational databases, and computer networks using Laravel, Flutter, Python, and Docker.",
  about_detail:
    "Based in Tangerang Regency, Banten, I am a 5th-semester Informatics Engineering undergraduate at Universitas Esa Unggul (3.67 GPA) with a vocational background in Computer and Network Engineering (TKJ) and a Competency Certificate in WAN Network Security Troubleshooting.\n\nIn software development, I build end-to-end systems covering problem analysis, relational database modeling (ERD across MySQL, PostgreSQL, and MariaDB), REST API architecture and multi-role access control (RBAC), to production web and mobile interfaces using Laravel 12, Filament v3, Flutter, FastAPI, SvelteKit, Docker Compose, and GitHub Actions CI/CD—including winning 1st Place at the Universitas Esa Unggul PAS Project Festival (January 2026).\n\nMy industrial internship (PKL) at PT Garuda Metalindo Tbk instilled strong discipline in following SOPs, attention to detail in Quality Control (QC), teamwork, and meeting production targets. I am actively open to internship and project opportunities across Web Development, Software Engineering, IT Support, and Computer Networking.",
  availability: "Available for work",
  skillPercentages: {
    "Laravel & Backend Architecture": "Laravel & Backend Architecture",
    "Flutter & Mobile Engineering": "Flutter & Mobile Engineering",
    "MySQL & Relational Modeling": "MySQL & Relational Modeling",
    "Docker, Linux & Networking": "Docker, Linux & Networking",
    "Python & Automation": "Python & Automation",
    "Jaringan Komputer": "Computer Networking",
  } as Record<string, string>,
};

const PROFILE_CONTENT_ID = {
  tagline: "Full Stack Developer | Mahasiswa Teknik Informatika",
  availability: "Tersedia untuk bekerja",
  skillPercentages: {
    "Laravel & Backend Architecture": "Laravel & Arsitektur Backend",
    "Flutter & Mobile Engineering": "Flutter & Pengembangan Mobile",
    "MySQL & Relational Modeling": "MySQL & Pemodelan Relasional",
    "Docker, Linux & Networking": "Docker, Linux & Jaringan",
    "Python & Automation": "Python & Otomasi",
  } as Record<string, string>,
};

const PROJECT_CONTENT_EN: Record<
  string,
  {
    title: string;
    description: string;
    problem_analysis: string;
    solution: string;
    features: string[];
  }
> = {
  "kafe-kita-pos": {
    title: "Kafe Kita — QR Self-Service Ordering, POS Cashier & Kitchen Display System (KDS)",
    description:
      "A per-table QR Code self-service ordering system seamlessly integrated with a Cashier POS, FIFO Kitchen Display System (KDS), and Admin Dashboard. Engineered for high performance using Rust (Laravel for Rust), PostgreSQL 16, Inertia v3, React 19, TypeScript, and Tailwind CSS v4.",
    problem_analysis:
      "Cafes and restaurants frequently face long cashier queues while customers browse menus, manual order recording mistakes, fake-order risks when tickets reach the kitchen before payment, and slow order-status coordination between the cashier counter and kitchen staff.",
    solution:
      "Implemented a Self-Order, Pay-First, Kitchen-FIFO architecture powered by Rust (Laravel for Rust 0.7) and PostgreSQL 16 featuring cryptographically random 43-character per-table QR tokens, automatic 15-minute unpaid order expiration, split-pane Cashier POS (Cash & Manual QRIS) with 2-step void/refund, and a high-contrast KDS with delay timers and Wake Lock.",
    features: [
      "Login-free QR Self-Ordering (/order/{qr_token}) with category filtering, per-item notes, tax/service estimation, and real-time order tracking (/order/status/{status_token})",
      "Real-time split-pane Cashier POS (/kasir) with audio alerts, Cash payment verification (auto thousand formatting & instant change), and Manual QRIS confirmation",
      "Quick out-of-stock toggle, mandatory rejection reasons, and 2-step Void & Refund workflow broadcasting a 30-second red alert banner & sound to the kitchen",
      "High-contrast dark Kitchen Display System (/dapur) ordered FIFO with live delay timers (>10m yellow, >15m red), 1-tap status progression, and Always On (Wake Lock)",
      "Full Admin Dashboard (/admin) for menu & photo uploads (up to 4 MB), single/bulk QR printing & token regeneration, integer basis-points tax/service settings, and multi-role staff management",
      "Sales history (/kasir/riwayat) with separate refund tracking and net revenue reporting in WIB timezone backed by automated Rust `cargo test` suites",
    ],
  },
  "finchat-smart-finance-mobile": {
    title: "FinChat — Smart Personal Finance & Receipt OCR App",
    description:
      "A Flutter and FastAPI personal finance mobile app combining multi-wallet management, budgets, savings, and debt tracking with an NLP assistant and local ONNX Runtime OCR for shopping receipts and mobile banking screenshots.",
    problem_analysis:
      "Manual expense tracking on mobile devices often stops because users dislike repeatedly typing amounts and categories. Meanwhile, paid cloud OCR services increase operational costs, while embedding ML models directly into the Android app bloats APK size and slows down older devices.",
    solution:
      "Offloaded OCR inference to a FastAPI backend powered by RapidOCR (CPU-only ONNX Runtime) processed 100% in RAM without storing images on disk, paired with a 2-step Draft-Confirm flow, automatic wallet detection (cash/QRIS/bank/e-wallet), and SQLAlchemy row-level locking to guarantee balance consistency.",
    features: [
      "Paper receipt & m-banking/QRIS screenshot scanning via local RapidOCR ONNX (0.5–1s) with a Draft-Confirm preview workflow",
      "FinChat NLP ChatBot for fast natural-language transaction logging and multi-amount disambiguation",
      "Multi-Wallet management (Cash, Bank, E-Wallet) with inter-wallet transfers, balance adjustments, and balance archives",
      "Budget limits, Savings goals, and Debt & Receivables modules with anti-overpayment guards",
      "Secure authentication with 6-digit Email OTP verification, Google Sign-In OAuth 2.0, JWT blacklist, and rate limiting",
      "Cashflow analytics and direct financial report exports to PDF and Excel (.xlsx)",
    ],
  },
  "ppl-absensi-smk": {
    title: "Vocational School Digital Attendance System (QR Code & GPS)",
    description:
      "A student attendance web application built with SvelteKit 3, TypeScript, and PostgreSQL for SMK Putra Perdana Indonesia to replace physical fingerprint machines, supporting dynamic QR Code validation and GPS radius checks across 6 user roles.",
    problem_analysis:
      "Conventional fingerprint machines in schools often cause long morning queues, are prone to hardware failures, and do not provide real-time attendance visibility for homeroom teachers, school counselors, or parents.",
    solution:
      "Built a full-stack web architecture using SvelteKit 3 (Svelte 5) and Drizzle ORM on PostgreSQL 17 inside Docker containers, combining per-class QR Code sessions with GPS coordinate verification, strict RBAC on every endpoint, Argon2 + Jose authentication, and automated Playwright end-to-end testing.",
    features: [
      "Isolated multi-role system for 6 roles: Admin (Staff), Teacher, Homeroom Teacher, Counselor, Student, and Parent",
      "Check-in & check-out student attendance via QR Code scanning (`html5-qrcode`) validated against the school GPS radius",
      "Online leave/sick permission submissions with supporting attachments and dispensation approvals by homeroom teachers",
      "Counselor monitoring dashboard to identify students needing attention along with follow-up notes",
      "Attendance recap exports to Excel (`exceljs`), academic schedule & calendar management, and automated database backup scripts",
      "Automated unit test (`node:test`) and Playwright E2E test suites running against an isolated database",
    ],
  },
  "rsa-document-protector": {
    title: "RSA Document Protector — Hybrid PDF Encryption Web App",
    description:
      "A document security web application powered by FastAPI and Python Cryptography to encrypt and decrypt PDF files using a hybrid RSA-3072 OAEP/SHA-256 and AES-256-GCM scheme stored in a custom `.rsapdf` (`RSAPDF02`) binary format.",
    problem_analysis:
      "Distributing sensitive PDF documents without asymmetric encryption leaves them vulnerable to interception or tampering, while pure RSA encryption has a small payload size limit that makes it impractical for PDF files up to 10 MB.",
    solution:
      "Implemented a Hybrid Encryption Engine (`crypto_engine.py`) that generates a random AES-256 symmetric key and 12-byte nonce to encrypt PDF payloads with GCM header authentication (AAD), wraps the AES key with RSA-3072 OAEP/SHA-256, and logs audit history locally in SQLite verified by `pytest` unit & API tests.",
    features: [
      "RSA-3072 keypair generator (`rsa_public.pem` and password-protected PKCS#8 `rsa_private.pem` requiring at least 8 characters)",
      "PDF encryption up to 10 MB with `%PDF-` signature validation into the `.rsapdf` (`RSAPDF02`) binary format",
      "Authenticated decryption using AES-256-GCM tags that automatically reject files if even a single ciphertext bit is altered",
      "Activity history tracking up to the last 100 operations and statistical summaries stored locally in SQLite (`history.db`)",
      "Auto-documented REST API via Swagger UI (`/docs`) backed by `pytest` and `httpx` integration tests",
    ],
  },
  "dompetkuu-2026": {
    title: "DompetKuu — Multi-Role Family Finance Management System",
    description:
      "A Web Programming Final Project built with Laravel 12 and Filament v3 for family and personal finance management featuring 3 separate panels (Admin, Parent, Child), expense approval workflows, audit trails, and Docker + Nginx + MariaDB deployment.",
    problem_analysis:
      "Household budget management between parents and family members often lacks transparency without a centralized system that separates access permissions, expense approvals, and structured transaction correction requests.",
    solution:
      "Designed a multi-panel Laravel 12 + Filament v3 application with hierarchical account relations (`parent_id`), an Approval Workflow queue for Child transactions (plus auto-approved Personal Mode), Filament Shield RBAC authorization, real-time database notifications, and full containerization via Docker Compose, Nginx SSL, and MariaDB 10.11.",
    features: [
      "3 separate Filament panels (Admin, Parent, Child) plus automatic Personal Mode without approval overhead",
      "Approval Queue and Transaction Requests (edit/delete requests on approved transactions) between Child and Parent",
      "Income, Expense, weekly/monthly Budget limits, and Savings Goals management with deposit history",
      "Email/password authentication, Google OAuth (Laravel Socialite), and Laravel Sanctum REST API",
      "Comprehensive Activity Log & Audit Trail (`spatie/laravel-activitylog`) protected by Filament Shield RBAC",
      "Chart.js analytics reports and financial document exports to PDF (`laravel-dompdf`) and Excel (`maatwebsite/excel`)",
    ],
  },
  "bzstore-pos-desktop-pbo": {
    title: "BZStore — Desktop Point-of-Sale & Inventory App (Java Swing OOP)",
    description:
      "An Object-Oriented Programming Final Project delivering a Java Swing desktop Point-of-Sale (POS) and store inventory app applying encapsulation, class inheritance, real-time stock validation, and exception handling.",
    problem_analysis:
      "Manual retail transaction recording is prone to subtotal and discount calculation mistakes as well as stock count mismatches whenever items are added to or removed from the shopping cart.",
    solution:
      "Separated domain logic and UI into `model` (`Admin`, `Pembeli`, `Barang`) and `view` (`TokoUI`) packages in Java Swing, applying `Pembeli extends Admin` inheritance, stock integrity protection via `IllegalArgumentException`, and instant synchronization between product and cart tables.",
    features: [
      "Structured OOP modeling with inheritance (`Pembeli extends Admin`), method overriding, and `Barang` data encapsulation",
      "Java Swing desktop interface (`TokoUI`) displaying a live product catalog with real-time stock and shopping cart table",
      "Strict quantity input and stock availability validation with exception handling (`IllegalArgumentException`)",
      "Automatic stock restoration back to the catalog whenever an item is removed from the shopping cart",
      "Automatic total calculation, 2% discount for transactions >= Rp 100,000, and printable transaction receipts",
    ],
  },
};

const EXPERIENCE_CONTENT_EN: Record<
  string,
  {
    title: string;
    company: string;
    period: string;
    description: string;
  }
> = {
  "exp-001": {
    title: "B.Sc. in Informatics Engineering (5th Semester · GPA 3.67)",
    company: "Universitas Esa Unggul — Tangerang",
    period: "2024 — Present",
    description:
      "Pursuing a Bachelor's degree in Informatics Engineering (5th semester) with a 3.67 GPA. Focusing on Database Systems, Computer Networking, Web Programming, and Software Development.",
  },
  "exp-002": {
    title: "1st Place Winner — PAS Project Festival (SWE, OOP, Database)",
    company: "Universitas Esa Unggul",
    period: "January 2026",
    description:
      "Team member awarded 1st Place at the End-of-Semester Project Festival (PAS) integrating Software Engineering, Object-Oriented Programming, and Database Systems.",
  },
  "exp-003": {
    title: "TKJ Competency Certification — WAN Network Security Troubleshooting",
    company: "SMK Avicena Rajeg & CV Fadhil Teknologi Sejahtera",
    period: "March 2024",
    description:
      "Earned a Certificate of Competency in Computer and Network Engineering (TKJ) specializing in WAN Network Security Troubleshooting, assessed externally by CV Fadhil Teknologi Sejahtera with a Competent rating.",
  },
  "exp-004": {
    title: "Industrial Internship (PKL) — Production Department",
    company: "PT Garuda Metalindo Tbk",
    period: "Nov 2022 — Feb 2023",
    description:
      "Operated trimming machinery while weighing and recording daily production output reports, assisted rolling line operations and oil dryer processes, conducted Quality Control (QC) sorting to separate passing and defective products, and maintained equipment in compliance with SOPs, production targets, and K3 safety standards (completed February 2023 with a Good rating).",
  },
  "exp-005": {
    title: "Computer and Network Engineering (TKJ)",
    company: "SMK Avicena Rajeg — Tangerang Regency",
    period: "2021 — 2024",
    description:
      "Completed vocational secondary education majoring in Computer and Network Engineering (TKJ), focusing on network installation, system administration, and hardware & WAN/LAN troubleshooting.",
  },
};

const EXPERIENCE_CONTENT_ID: Record<
  string,
  {
    title: string;
    company: string;
    period: string;
    description: string;
  }
> = {
  "exp-001": {
    title: "S1 Teknik Informatika (Semester 5 · IPK 3,67)",
    company: "Universitas Esa Unggul — Tangerang",
    period: "2024 — Sekarang",
    description:
      "Menempuh studi S1 Teknik Informatika semester 5 dengan IPK 3,67. Fokus mendalami Basis Data, Jaringan Komputer, Pemrograman Web, dan Pengembangan Perangkat Lunak.",
  },
  "exp-002": {
    title: "Juara 1 Project Festival PAS (RPL, PBO, Basis Data)",
    company: "Universitas Esa Unggul",
    period: "Januari 2026",
    description:
      "Anggota tim peraih Juara 1 pada ajang Project Festival Penilaian Akhir Semester (PAS) terintegrasi mata kuliah Rekayasa Perangkat Lunak (RPL), Pemrograman Berorientasi Objek (PBO), dan Basis Data.",
  },
  "exp-003": {
    title: "Sertifikasi Kompetensi Keahlian TKJ — Keamanan Jaringan WAN",
    company: "SMK Avicena Rajeg & CV Fadhil Teknologi Sejahtera",
    period: "Maret 2024",
    description:
      "Meraih Sertifikat Kompetensi Keahlian Teknik Komputer dan Jaringan (TKJ) pada skema Troubleshooting Keamanan Jaringan pada Jaringan WAN bersama penguji eksternal CV Fadhil Teknologi Sejahtera dengan predikat Kompeten.",
  },
  "exp-004": {
    title: "Peserta Praktik Kerja Lapangan (PKL) — Bagian Produksi",
    company: "PT Garuda Metalindo Tbk",
    period: "Nov 2022 — Feb 2023",
    description:
      "Menjalankan mesin trimming serta menimbang dan mencatat hasil produksi untuk laporan output harian, ditempatkan di bagian rolling dan membantu proses oil dryer, melakukan sortir serta pengecekan kualitas (QC) produk layak dan cacat, serta bekerja sesuai SOP, target produksi, dan standar K3 (Sertifikat Praktik Kerja Industri Februari 2023 dengan predikat Baik).",
  },
  "exp-005": {
    title: "Teknik Komputer dan Jaringan (TKJ)",
    company: "SMK Avicena Rajeg — Kab. Tangerang",
    period: "2021 — 2024",
    description:
      "Menyelesaikan pendidikan menengah kejuruan jurusan Teknik Komputer dan Jaringan (TKJ) dengan fokus pada instalasi jaringan, administrasi sistem, serta troubleshooting perangkat keras dan jaringan WAN/LAN.",
  },
};

export function localizeProfile(profile: Profile, locale: Locale): Profile {
  if (locale === "en") {
    return {
      ...profile,
      tagline: PROFILE_CONTENT_EN.tagline,
      bio: PROFILE_CONTENT_EN.bio,
      about_detail: PROFILE_CONTENT_EN.about_detail,
      availability: PROFILE_CONTENT_EN.availability,
      skill_percentages: profile.skill_percentages.map((item) => ({
        ...item,
        name: PROFILE_CONTENT_EN.skillPercentages[item.name] ?? item.name,
      })),
    };
  }

  return {
    ...profile,
    tagline: PROFILE_CONTENT_ID.tagline,
    availability:
      profile.availability === "Available for work"
        ? PROFILE_CONTENT_ID.availability
        : profile.availability,
    skill_percentages: profile.skill_percentages.map((item) => ({
      ...item,
      name: PROFILE_CONTENT_ID.skillPercentages[item.name] ?? item.name,
    })),
  };
}

export function localizeProject(project: Project, locale: Locale): Project {
  if (locale === "en") {
    const en = PROJECT_CONTENT_EN[project.slug];
    if (!en) return project;
    return {
      ...project,
      title: en.title,
      description: en.description,
      problem_analysis: en.problem_analysis,
      solution: en.solution,
      features: en.features,
    };
  }
  return project;
}

export function localizeExperience(
  experience: Experience,
  locale: Locale
): Experience {
  const map = locale === "en" ? EXPERIENCE_CONTENT_EN : EXPERIENCE_CONTENT_ID;
  const localized = map[experience.id];
  if (!localized) return experience;
  return {
    ...experience,
    title: localized.title,
    company: localized.company,
    period: localized.period,
    description: localized.description,
  };
}

export function formatLocalizedDate(dateString: string, locale: Locale): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(date);
}
