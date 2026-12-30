# Rizqi Bagas Wicaksono — Biophilic Nature Developer Portfolio

Portofolio web pribadi bertema **Biophilic Nature** (*Deep Forest Moss Green*) untuk **Rizqi Bagas Wicaksono** (Full Stack Developer & Mahasiswa S1 Teknik Informatika, Universitas Esa Unggul). Dibangun menggunakan **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP ScrollTrigger**, dan **Lenis Smooth Scroll**.

---

## Fitur Utama

- **Biophilic Nature UI & Animasi 60fps**
  - **Hero Scroll-Linked Portrait**: Animasi masuk & keluar *reversible* pada foto profil dan monogram `RB` menggunakan GSAP `ScrollTrigger` (`scrub: true`).
  - **Infinite Skills Marquee**: Daftar keahlian satu baris berjalan mulus ke kanan dengan logo Devicon berwarna asli, *edge fade mask*, dan *pause on hover*.
  - **Organic Growing Vine Timeline**: Sulur akar emerald bercahaya melengkung (*S-curve*) pada halaman Experience & Education yang menggambar diri mengikuti scroll (`strokeDashoffset`), lengkap dengan daun mekar, sulur spiral, partikel cahaya, dan node medali ganda.
  - **Living Tropical Foliage**: Bingkai dedaunan Monstera & pakis multi-helai yang bergoyang lembut serta daun-daun kecil melayang di seluruh halaman publik.
- **Dukungan Dwibahasa (`EN` / `ID`)**: Pengalih bahasa instan di navbar untuk seluruh konten profil, proyek, pengalaman, dan antarmuka.
- **Arsip & Studi Kasus Proyek (`/projects` & `/projects/[slug]`)**: Filter status, pencarian real-time, pratinjau mockup UI kustom, bar progres beranimasi, analisis masalah, solusi arsitektur, serta lightbox diagram (Flowchart, ERD, Use Case).
- **Linimasa Pengalaman & Pendidikan (`/experience`)**: Filter kategori (`All`, `Work & Internships`, `Academic & Leadership`) terintegrasi dengan sulur akar interaktif.
- **Halaman Tentang & Kontak (`/about` & `/contact`)**: Ringkasan pendidikan, bar keahlian beranimasi, unduh CV, salin email satu klik, tautan sosial, dan formulir pesan langsung.
- **Dashboard Admin Terproteksi (`/admin`)**: Manajemen profil, proyek, pengalaman, pesan masuk, dan unggah aset lokal (`/api/upload`).

---

## Proyek Unggulan

1. **Kafe Kita POS** — Sistem QR Self-Service Ordering, POS Kasir & Kitchen Display System (KDS) berbasis Rust (*Laravel for Rust*), PostgreSQL 16, Inertia v3, React 19, dan TypeScript.
2. **FinChat** — Aplikasi mobile pencatatan keuangan pribadi berbasis Flutter & FastAPI dengan NLP assistant dan OCR struk lokal berbasis ONNX Runtime.
3. **Sistem Absensi Digital SMK** — Aplikasi kehadiran siswa berbasis SvelteKit 3, TypeScript, dan PostgreSQL dengan validasi QR Code dinamis dan radius GPS lintas 6 peran.
4. **RSA Document Protector** — Aplikasi web enkripsi PDF hibrida (RSA-3072 OAEP/SHA-256 + AES-256-GCM) berbasis FastAPI & Python Cryptography.
5. **DompetKuu** — Sistem manajemen keuangan keluarga multi-role berbasis Laravel 12, Filament v3, MariaDB, dan Docker.
6. **BZStore** — Aplikasi desktop POS & inventaris berbasis Java Swing OOP.

---

## Tech Stack

| Kategori | Teknologi |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack), React 19, TypeScript 5 |
| Styling | Tailwind CSS v4 (`@tailwindcss/turbopack`), Lucide React, Devicon |
| Animasi | GSAP 3 (`ScrollTrigger`), Lenis Smooth Scroll, CSS GPU Keyframes |
| Penyimpanan Data | Local JSON Store (`src/data/portfolio.json`) + Server Actions |
| Deployment | Vercel |

---

## Menjalankan Secara Lokal

### 1. Clone repositori & install dependensi
```bash
git clone https://github.com/GaassXX/rizqi-bagas-wicaksonoo.git
cd rizqi-bagas-wicaksonoo
npm install
```

### 2. Konfigurasi environment (opsional untuk `/admin`)
Salin `.env.example` menjadi `.env.local` dan sesuaikan variabel yang dibutuhkan.

### 3. Jalankan server pengembangan
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser.

### 4. Verifikasi lint & build produksi
```bash
npm run lint
npm run build
npm run start
```

---

## Struktur Direktori Utama

```text
src/
├── actions/             # Next.js Server Actions (auth, contact, CRUD admin)
├── app/
│   ├── (public)/        # Halaman publik: Home, About, Projects, Experience, Contact
│   ├── admin/           # Panel manajemen konten (/admin)
│   └── api/upload/      # Endpoint unggah gambar/dokumen lokal
├── components/
│   ├── layout/          # Navbar, Footer, LanguageSwitcher
│   ├── motion/          # SmoothScrollProvider, Reveal, ProgressBarFill, TimelineProgressLine
│   ├── public/          # HeroSection, TechMarquee, ProjectCard, ExperienceTimeline, dll.
│   └── ui/              # BotanicalDecor, SocialBrandIcon
├── data/
│   └── portfolio.json   # Sumber data profil, proyek, pengalaman, dan pesan
└── lib/
    ├── data/            # Helper pembacaan/penyimpanan data & cache
    └── i18n/            # Translasi dwibahasa EN / ID
```

---

## Kontak

- **Nama:** Rizqi Bagas Wicaksono
- **GitHub:** [github.com/GaassXX](https://github.com/GaassXX)
- **Email:** rizqibagaswicaksonoo@gmail.com
