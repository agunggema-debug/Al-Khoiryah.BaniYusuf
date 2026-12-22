export type JenjangKey = "tk" | "mi" | "mdta" | "ponpes";
export type JalurKey = "reguler" | "prestasi" | "afirmasi";

export const SITE_INFO = {
  nama: "Yayasan Al-Khoiriyah Bani Yusuf Al-Masum",
  namaPendek: "Al-Khoiriyah",
  tagline: "Lembaga pendidikan Islam yang hangat, modern, berkarakter, dan terpercaya.",
  alamat: "Jl. Selacau No.24, Kp. Sinarmukti RT.03, RW.04 Ds. Salacau Kec. Batujajar Kab. Bandung Barat",
  telepon: "0812-3456-7890",
  waNumber: process.env.NEXT_PUBLIC_WA_NUMBER || "6281234567890",
  email: "info@yayasan-alkhoiriyah.sch.id",
  jamOperasional: "Senin - Jumat: 08.00 - 14.00 WIB",
  tahunBerdiri: 2009,
  mapsUrl: "https://maps.google.com/?q=Yayasan+Al-Khoiriyah+Bani+Yusuf+Al-Masum",
};

export function getTahunAjaranAktif(referenceYear = 2026) {
  return `${referenceYear}/${referenceYear + 1}`;
}

export interface JenjangInfo {
  key: JenjangKey;
  name: string;
  fullName: string;
  usia: string;
  fokus: string;
  tahfidz: string;
  asrama: string;
  desc: string;
  logo: string;
  gelombang: string;
  biayaPendaftaran: number;
  biayaMasuk: number;
  sppPerBulan: number;
  biayaAsramaPerBulan: number;
  keunggulan: string[];
  badgeClass: string;
  accentTextClass: string;
  iconBgClass: string;
}

export const JENJANG_LIST: JenjangInfo[] = [
  {
    key: "tk",
    name: "TK",
    fullName: "Taman Kanak-Kanak",
    usia: "4–6 tahun",
    fokus: "Bermain sambil belajar",
    tahfidz: "Surat-surat pendek & doa harian",
    asrama: "Tidak tersedia",
    desc: "Pendekatan bermain sambil belajar, pengenalan karakter Islami, dan lingkungan yang ceria serta aman untuk tumbuh kembang anak.",
    logo: "/images/logos/logo-tk.png",
    gelombang: "Gelombang 1: Des – Feb | Gelombang 2: Mar – Jun",
    biayaPendaftaran: 150000,
    biayaMasuk: 1500000,
    sppPerBulan: 175000,
    biayaAsramaPerBulan: 0,
    keunggulan: ["Metode sentra bermain sambil belajar yang ramah anak", "Pengenalan huruf hijaiyah, iqro', dan doa harian", "Pengembangan motorik halus, kasar, seni, dan gerak", "Pendampingan guru bersertifikat PAUD"],
    badgeClass: "bg-primary/10 text-primary",
    accentTextClass: "text-primary",
    iconBgClass: "bg-primary/10 text-primary border-primary/20",
  },
  {
    key: "mi",
    name: "MI",
    fullName: "Madrasah Ibtidaiyah",
    usia: "7–12 tahun",
    fokus: "Akademik & penguatan agama",
    tahfidz: "Juz 30 & Juz 29",
    asrama: "Tidak tersedia",
    desc: "Keseimbangan akademik umum, penguatan agama serta tahfidz dasar, dan ragam ekstrakurikuler untuk membentuk karakter siswa.",
    logo: "/images/logos/logo-mi.png",
    gelombang: "Gelombang 1: Des – Feb | Gelombang 2: Mar – Jun",
    biayaPendaftaran: 200000,
    biayaMasuk: 2500000,
    sppPerBulan: 225000,
    biayaAsramaPerBulan: 0,
    keunggulan: [
      "Kurikulum nasional terintegrasi dengan mata pelajaran agama",
      "Program unggulan Tahfidz Al-Qur'an Juz 30 & Juz 29",
      "Pembiasaan Bahasa Arab dan Bahasa Inggris dasar",
      "Ekstrakurikuler Pramuka, olahraga, seni Islami, dan literasi",
    ],
    badgeClass: "bg-accent/15 text-accent-hover",
    accentTextClass: "text-accent-hover",
    iconBgClass: "bg-accent/10 text-accent-hover border-accent/25",
  },
  {
    key: "mdta",
    name: "MDTA",
    fullName: "Madrasah Diniyah Takmiliyah Awaliyah",
    usia: "7–12 tahun",
    fokus: "Akademik & penguatan agama",
    tahfidz: "Juz 30 & Juz 29",
    asrama: "Tidak tersedia",
    desc: "Satuan pendidikan keagamaan Islam nonformal di Indonesia (jenjang dasar, setara SD/MI) yang ditempuh selama 4 tahun dengan minimal 18 jam pelajaran per minggu di bawah naungan Kementerian Agama.",
    logo: "/images/logos/mdta.png",
    gelombang: "Gelombang 1: Des – Feb | Gelombang 2: Mar – Jun",
    biayaPendaftaran: 200000,
    biayaMasuk: 2500000,
    sppPerBulan: 225000,
    biayaAsramaPerBulan: 0,
    keunggulan: [
      "Kurikulum nasional terintegrasi dengan mata pelajaran agama",
      "Program unggulan Tahfidz Al-Qur'an Juz 30 & Juz 29",
      "Pembiasaan Bahasa Arab dan Bahasa Inggris dasar",
      "Ekstrakurikuler Pramuka, olahraga, seni Islami, dan literasi",
    ],
    badgeClass: "bg-accent/15 text-accent-hover",
    accentTextClass: "text-accent-hover",
    iconBgClass: "bg-accent/10 text-accent-hover border-accent/25",
  },
  {
    key: "ponpes",
    name: "Ponpes",
    fullName: "Pondok Pesantren",
    usia: "12–18 tahun",
    fokus: "Kepesantrenan & pembinaan akhlak",
    tahfidz: "Program Tahfidz 30 Juz",
    asrama: "Tersedia (putra & putri terpisah)",
    desc: "Kurikulum kepesantrenan (diniyah, kitab kuning, dan tahfidz), pembinaan akhlak, kehidupan asrama yang nyaman, dan kemandirian santri.",
    logo: "/images/logos/logo-ponpes.png",
    gelombang: "Gelombang 1: Des – Feb | Gelombang 2: Mar – Jun",
    biayaPendaftaran: 250000,
    biayaMasuk: 3500000,
    sppPerBulan: 350000,
    biayaAsramaPerBulan: 500000,
    keunggulan: ["Kajian diniyah dan kitab kuning berjenjang", "Program intensif Tahfidz Al-Qur'an hingga 30 Juz", "Asrama putra & putri terpisah dengan pengasuh 24 jam", "Pembinaan kemandirian, kepemimpinan, dan bahasa Arab/Inggris"],
    badgeClass: "bg-primary-alt/15 text-primary",
    accentTextClass: "text-primary-alt",
    iconBgClass: "bg-primary-alt/10 text-primary-alt border-primary-alt/25",
  },
];

export const JENJANG_MAP: Record<JenjangKey, JenjangInfo> = {
  tk: JENJANG_LIST[0],
  mi: JENJANG_LIST[1],
  mdta: JENJANG_LIST[2],
  ponpes: JENJANG_LIST[3],
};

export const JALUR_OPTIONS: { value: JalurKey; label: string; desc: string }[] = [
  {
    value: "reguler",
    label: "Pendaftaran Reguler",
    desc: "Jalur umum untuk seluruh calon siswa/santri baru.",
  },
  {
    value: "prestasi",
    label: "Jalur Prestasi",
    desc: "Bagi calon siswa/santri berprestasi akademik, tahfidz, atau non-akademik.",
  },
  {
    value: "afirmasi",
    label: "Jalur Afirmasi",
    desc: "Dukungan keringanan biaya bagi keluarga yang memenuhi kriteria.",
  },
];

export const SPMB_STEPS = [
  {
    number: "1",
    title: "Pilih Jenjang & Jalur",
    desc: "Pilih TK, MI, atau Ponpes serta jalur pendaftaran yang diinginkan.",
  },
  {
    number: "2",
    title: "Isi Formulir & Unggah Dokumen",
    desc: "Lengkapi biodata calon siswa/santri dan unggah KK, Akta, serta Pas Foto.",
  },
  {
    number: "3",
    title: "Pembayaran & Verifikasi Admin",
    desc: "Selesaikan biaya pendaftaran dan pantau verifikasi berkas oleh panitia.",
  },
  {
    number: "4",
    title: "Observasi & Pengumuman",
    desc: "Ikuti jadwal observasi/wawancara dan cek hasil kelulusan secara online.",
  },
];

export const STATS = [
  { value: 500, suffix: "+", label: "Santri & Siswa Aktif" },
  { value: 20, suffix: "+", label: "Tenaga Pendidik" },
  { value: 7, suffix: "", label: "Tahun Pengabdian" },
  { value: 30, suffix: "+", label: "Prestasi Lomba" },
];

export const PIMPINAN = [
  {
    initials: "AH",
    nama: "KH. Ahmad Hidayat",
    jabatan: "Ketua Yayasan",
    color: "bg-primary/15 text-primary",
  },
  {
    initials: "SR",
    nama: "Ustadzah Siti Rahayu, S.Pd.I",
    jabatan: "Koordinator Pendidikan (TK & MI)",
    color: "bg-accent/20 text-accent-hover",
  },
  {
    initials: "MF",
    nama: "Ust. Muhammad Fauzi, Lc.",
    jabatan: "Pengasuh Pondok Pesantren",
    color: "bg-primary-alt/15 text-primary",
  },
];

export const FASILITAS_LIST = [
  {
    name: "Ruang Kelas Nyaman",
    desc: "Ruang kelas dengan pencahayaan alami, ventilasi baik, dan media belajar interaktif.",
    category: "Akademik",
  },
  {
    name: "Perpustakaan & Pojok Baca",
    desc: "Koleksi buku pelajaran, literatur Islam, dan bacaan anak yang terus diperbarui.",
    category: "Akademik",
  },
  {
    name: "Lab Komputer & Literasi Digital",
    desc: "Fasilitas komputer untuk pembelajaran dasar teknologi informasi bagi siswa MI & santri.",
    category: "Akademik",
  },
  {
    name: "Asrama Putra & Putri",
    desc: "Asrama terpisah dengan pembinaan 24 jam, ruang belajar, dan lingkungan aman.",
    category: "Asrama",
  },
  {
    name: "Masjid & Ruang Tahfidz",
    desc: "Pusat ibadah berjamaah, setoran hafalan Al-Qur'an, dan kajian kitab kuning.",
    category: "Ibadah",
  },
  {
    name: "Kantin Sehat & Area Bermain",
    desc: "Kantin higienis bersertifikasi halal serta arena bermain ramah anak untuk TK & MI.",
    category: "Umum",
  },
];

export const GALERI_ITEMS = [
  {
    id: "tk-belajar",
    title: "Sentra Bermain & Kreativitas TK",
    category: "TK",
    desc: "Kegiatan mewarnai, meronce, dan bercerita kisah teladan Islami.",
    gradient: "from-primary/20 via-primary-alt/15 to-accent/15",
  },
  {
    id: "tk-outbound",
    title: "Outbound Edukatif TK",
    category: "TK",
    desc: "Belajar mengenal alam, kemandirian, dan kerja sama bersama teman sebaya.",
    gradient: "from-primary-alt/20 via-primary/10 to-accent/15",
  },
  {
    id: "mi-tahfidz",
    title: "Halaqah Tahfidz Siswa MI",
    category: "MI",
    desc: "Pembiasaan muraja'ah Juz 30 setiap pagi sebelum pembelajaran dimulai.",
    gradient: "from-accent/25 via-accent/10 to-primary/10",
  },
  {
    id: "mi-pramuka",
    title: "Ekstrakurikuler Pramuka & Olahraga",
    category: "MI",
    desc: "Latihan kepemimpinan, kedisiplinan, dan sportivitas siswa MI.",
    gradient: "from-primary/15 via-accent/15 to-primary-alt/10",
  },
  {
    id: "ponpes-kitab",
    title: "Kajian Kitab Kuning Ponpes",
    category: "Ponpes",
    desc: "Pengajian sorogan dan bandongan bersama asatidz setiap ba'da Subuh dan Maghrib.",
    gradient: "from-primary/25 via-primary-alt/20 to-primary/10",
  },
  {
    id: "ponpes-asrama",
    title: "Lingkungan Asrama & Masjid",
    category: "Ponpes",
    desc: "Suasana asrama yang bersih, tenang, dan mendukung budaya belajar santri.",
    gradient: "from-primary-alt/25 via-primary/15 to-accent/10",
  },
];

export const BERITA_LIST = [
  {
    id: "spmb-2026",
    title: `SPMB Tahun Ajaran ${getTahunAjaranAktif()} Resmi Dibuka`,
    excerpt: "Pendaftaran siswa dan santri baru untuk unit TK, MI, dan Pondok Pesantren kini tersedia secara online dalam satu pintu melalui portal SPMB.",
    date: "15 Desember 2026",
    category: "SPMB",
    readTime: "3 menit baca",
  },
  {
    id: "prestasi-mi-quran",
    title: "Siswa MI Raih Juara 1 Lomba MTQ Tingkat Kabupaten",
    excerpt: "Ananda siswa kelas 5 Madrasah Ibtidaiyah Al-Khoiriyah berhasil meraih juara 1 cabang Tilawah dan Tahfidz Juz 30 tingkat kabupaten.",
    date: "10 Desember 2026",
    category: "Prestasi",
    readTime: "2 menit baca",
  },
  {
    id: "outbound-tk",
    title: "Kegiatan Outbound TK Semester Ganjil Berjalan Ceria",
    excerpt: "Anak-anak TK mengikuti kegiatan outbound edukatif untuk melatih keberanian, motorik, serta kecintaan terhadap lingkungan sekitar.",
    date: "5 Desember 2026",
    category: "Kegiatan",
    readTime: "2 menit baca",
  },
  {
    id: "orientasi-ponpes",
    title: "Masa Pengenalan & Pembinaan Santri Baru Ponpes",
    excerpt: "Program orientasi santri baru memperkenalkan budaya disiplin, adab penuntut ilmu, dan jadwal halaqah harian di Pondok Pesantren.",
    date: "1 Desember 2026",
    category: "Ponpes",
    readTime: "4 menit baca",
  },
];

export const AGENDA_LIST = [
  {
    id: "obs-tk",
    title: "Observasi Calon Siswa TK Gelombang 1",
    date: "10 Januari 2027",
    time: "08.00 - 11.30 WIB",
    location: "Gedung TK Al-Khoiriyah",
    unit: "TK",
  },
  {
    id: "wawancara-ponpes",
    title: "Wawancara & Pemetaan Tahfidz Calon Santri",
    date: "16 Januari 2027",
    time: "08.30 - 14.30 WIB",
    location: "Aula Pondok Pesantren Al-Masum",
    unit: "Ponpes",
  },
  {
    id: "pengumuman-gel1",
    title: "Pengumuman Kelulusan SPMB Gelombang 1",
    date: "23 Januari 2027",
    time: "10.00 WIB",
    location: "Portal Cek Status & WhatsApp",
    unit: "Semua Unit",
  },
];

export const FAQ_LIST = [
  {
    q: "Bagaimana cara mendaftarkan anak saya?",
    a: "Anda dapat mendaftar secara online melalui menu SPMB → Daftar SPMB di website ini, mengunggah berkas KK, Akta Kelahiran, dan Pas Foto, lalu memantau status melalui menu Cek Status.",
    category: "Umum",
  },
  {
    q: "Berapa biaya pendaftaran dan SPP?",
    a: "Biaya pendaftaran mulai dari Rp150.000 (TK), Rp200.000 (MI), dan Rp250.000 (Ponpes). Estimasi lengkap biaya masuk, SPP bulanan, dan asrama dapat dihitung di Kalkulator Estimasi Biaya pada halaman SPMB.",
    category: "Biaya",
  },
  {
    q: "Dokumen apa saja yang wajib disiapkan?",
    a: "Siapkan foto atau scan Kartu Keluarga (KK), Akta Kelahiran, dan Pas Foto terbaru calon siswa/santri dalam format JPG, PNG, atau PDF (maksimal 2 MB per file).",
    category: "Syarat",
  },
  {
    q: "Apakah siswa TK dan MI menggunakan seragam?",
    a: "Ya, seluruh siswa TK, MI, dan santri Ponpes menggunakan seragam resmi yang ditentukan yayasan. Informasi paket seragam disampaikan setelah pengumuman kelulusan.",
    category: "Syarat",
  },
  {
    q: "Bagaimana jam operasional sekolah?",
    a: "Jam belajar TK: 07.30 - 12.00 WIB. Jam belajar MI: 07.00 - 13.30 WIB. Jam layanan administrasi yayasan: Senin - Jumat, 07.00 - 15.00 WIB.",
    category: "Jam Sekolah",
  },
  {
    q: "Apakah tersedia asrama untuk santri Pondok Pesantren?",
    a: "Ya, tersedia asrama putra dan putri yang terpisah dengan pengasuh 24 jam, makan bergizi 3 kali sehari, serta jadwal kunjungan wali santri setiap Sabtu & Minggu pukul 08.00 - 16.00 WIB.",
    category: "Asrama",
  },
];

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${SITE_INFO.waNumber}?text=${encodeURIComponent(message)}`;
}
