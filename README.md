# Website Resmi & Portal SPMB Yayasan Al-Khoiriyah Bani Yusuf Al-Masum

Website profil resmi dan portal **Sistem Penerimaan Siswa Baru (SPMB)** terpadu untuk **TK**, **MI**, dan **Pondok Pesantren** Yayasan Al-Khoiriyah Bani Yusuf Al-Masum. Dibangun dengan nuansa visual **Islamic Elegan** yang hangat, modern, dan responsif.

## Fitur Utama

- **Beranda Interaktif**: Hero *slideshow* latar penuh dari foto asli yayasan (`public/images/heros/`), kaligrafi Basmalah, statistik capaian animasi, switcher interaktif unit pendidikan (TK/MI/Ponpes), alur SPMB 4 langkah, fasilitas unggulan, serta berita & agenda terbaru.
- **Profil & Unit Pendidikan**: Halaman Tentang Kami, overview Unit Pendidikan, serta halaman detail untuk **TK**, **MI**, dan **Pondok Pesantren**.
- **Portal SPMB Terpadu**:
  - Matriks perbandingan program & gelombang pendaftaran.
  - Kalkulator estimasi biaya (formulir, uang pangkal, SPP, dan opsi asrama Ponpes).
  - Formulir pendaftaran online 4 langkah berbasis **React Hook Form + Zod v4** dengan *animated progress stepper* dan validasi berkas (KK, Akta, Pas Foto).
  - Cek status pendaftaran real-time (`/spmb/cek-status`) menggunakan nomor pendaftaran.
- **Fasilitas, Galeri, Berita & Agenda**: Filter kategori interaktif dan modal pratinjau galeri.
- **Kontak, FAQ & WhatsApp**: Pencarian dan filter akordeon FAQ, tautan Google Maps, serta tombol mengambang **WhatsApp** dengan pilihan langsung Admin TK, Admin MI, dan Admin Ponpes.
- **SEO & Performa**: Schema JSON-LD (`EducationalOrganization` / `School`), `sitemap.xml`, `robots.txt`, optimasi gambar AVIF/WebP via `next/image`, serta dukungan `prefers-reduced-motion`.

## Teknologi

- **Framework**: Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching)
- **UI & Styling**: React 19, Tailwind CSS v4 (`@tailwindcss/turbopack`), Lucide Icons
- **Animasi**: Framer Motion (`LazyMotion` + `domAnimation`)
- **Tipografi**: `Plus Jakarta Sans`, `Nunito`, `Inter`, dan `Amiri` via `next/font/google`
- **Validasi Form**: React Hook Form + Zod v4 (`@hookform/resolvers`)
- **Database**: Supabase (PostgreSQL dengan skema RLS di `supabase/schema.sql`) dengan fallback penyimpanan lokal otomatis (`.data/spmb-registrations.json`) saat dijalankan tanpa kredensial Supabase.

## Struktur Proyek

```text
src/
├── app/
│   ├── api/spmb/
│   │   ├── daftar/route.ts       # Endpoint POST pendaftaran SPMB
│   │   └── status/route.ts       # Endpoint GET cek status SPMB
│   ├── berita-dan-agenda/
│   ├── fasilitas-dan-galeri/
│   ├── kontak/
│   ├── pendidikan/               # TK, MI, Ponpes
│   ├── spmb/                     # Portal, alur-dan-syarat, daftar, cek-status
│   ├── tentang-kami/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/                   # Navbar, Footer, Hero, SPMB forms, dll.
└── lib/
    ├── site-data.ts              # Data terpusat unit, biaya, FAQ, berita
    ├── spmb-schema.ts            # Skema validasi Zod v4
    ├── spmb-store.ts             # Store Supabase REST / fallback JSON lokal
    └── utils.ts
public/
└── images/
    ├── heros/                    # Foto latar hero slideshow
    ├── logos/                    # Logo yayasan & unit pendidikan
    └── ekstrakulikuler/          # Dokumentasi foto ekstrakurikuler
supabase/
└── schema.sql                    # Skema tabel & RLS Supabase PostgreSQL
```

## Menjalankan di Lokal

1. **Instal dependensi:**
   ```bash
   npm install
   ```

2. **(Opsional) Siapkan environment variable:**
   Salin `.env.example` menjadi `.env.local` bila ingin menyesuaikan nomor WhatsApp, URL situs, atau menghubungkan Supabase.
   ```bash
   cp .env.example .env.local
   ```
   > Tanpa `.env.local`, website tetap berjalan penuh secara lokal dan data SPMB disimpan di `.data/spmb-registrations.json` (otomatis di-ignore Git).

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.

## Kode Simulasi Cek Status SPMB

Pada mode lokal, tersedia 3 kode pendaftaran contoh untuk mencoba halaman `/spmb/cek-status`:

- `SPMB-2026-0001` — Berkas Terverifikasi (TK)
- `SPMB-2026-0002` — Menunggu Verifikasi (MI)
- `SPMB-2026-0003` — Dinyatakan Lulus (Ponpes)

## Perintah Pengujian & Build

```bash
npx tsc --noEmit   # Pemeriksaan tipe TypeScript
npm run lint       # Pemeriksaan ESLint
npm run build      # Build produksi Next.js
npm run start      # Menjalankan hasil build produksi
```

## Integrasi Supabase (Produksi)

1. Buat proyek baru di [Supabase](https://supabase.com/).
2. Jalankan isi file `supabase/schema.sql` melalui SQL Editor Supabase.
3. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` pada environment variable deployment (misalnya di Vercel).
