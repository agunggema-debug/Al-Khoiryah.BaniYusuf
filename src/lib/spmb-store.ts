import { promises as fs } from "node:fs";
import path from "node:path";
import { JENJANG_MAP, getTahunAjaranAktif } from "@/lib/site-data";
import type { SpmbRecord, SpmbRegistrationData } from "@/lib/spmb-schema";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "spmb-registrations.json");

const DEMO_RECORDS: SpmbRecord[] = [
  {
    kodePendaftaran: "SPMB-2026-0001",
    tahunAjaran: getTahunAjaranAktif(),
    jenjang: "tk",
    jalur: "reguler",
    namaAnak: "Aisyah Putri Ramadhani",
    tempatLahir: "Bandung",
    tanggalLahir: "2021-04-12",
    namaAyah: "Budi Santoso",
    namaIbu: "Siti Aminah",
    nomorHp: "081234567891",
    email: "budi.santoso@example.com",
    dokumen: [
      { jenis: "KK", namaFile: "kk-budi.pdf", ukuranBytes: 245000, tipeMime: "application/pdf" },
      { jenis: "Akta", namaFile: "akta-aisyah.pdf", ukuranBytes: 180000, tipeMime: "application/pdf" },
      { jenis: "Pas Foto", namaFile: "foto-aisyah.jpg", ukuranBytes: 95000, tipeMime: "image/jpeg" },
    ],
    status: "verified",
    catatanAdmin: "Berkas lengkap dan telah diverifikasi panitia. Silakan hadir sesuai jadwal observasi.",
    jadwalObservasi: "Sabtu, 10 Januari 2027 • 08.30 WIB di Gedung TK Al-Khoiriyah",
    biayaPendaftaran: JENJANG_MAP.tk.biayaPendaftaran,
    statusPembayaran: "lunas",
    createdAt: "2026-12-15T08:00:00.000Z",
  },
  {
    kodePendaftaran: "SPMB-2026-0002",
    tahunAjaran: getTahunAjaranAktif(),
    jenjang: "mi",
    jalur: "prestasi",
    namaAnak: "Muhammad Rayyan Al-Fatih",
    tempatLahir: "Surabaya",
    tanggalLahir: "2019-07-05",
    namaAyah: "Hendra Wijaya",
    namaIbu: "Nurul Hidayah",
    nomorHp: "081234567892",
    email: "hendra.w@example.com",
    dokumen: [
      { jenis: "KK", namaFile: "kk-hendra.pdf", ukuranBytes: 210000, tipeMime: "application/pdf" },
      { jenis: "Akta", namaFile: "akta-rayyan.pdf", ukuranBytes: 175000, tipeMime: "application/pdf" },
    ],
    status: "pending",
    catatanAdmin: "Berkas sedang dalam antrean verifikasi panitia SPMB.",
    jadwalObservasi: null,
    biayaPendaftaran: JENJANG_MAP.mi.biayaPendaftaran,
    statusPembayaran: "menunggu_konfirmasi",
    createdAt: "2026-12-18T10:30:00.000Z",
  },
  {
    kodePendaftaran: "SPMB-2026-0003",
    tahunAjaran: getTahunAjaranAktif(),
    jenjang: "ponpes",
    jalur: "reguler",
    namaAnak: "Zayd Abdurrahman",
    tempatLahir: "Yogyakarta",
    tanggalLahir: "2013-02-20",
    namaAyah: "Hasan Basri",
    namaIbu: "Fatimah Azzahra",
    nomorHp: "081234567893",
    email: "hasan.basri@example.com",
    dokumen: [
      { jenis: "KK", namaFile: "kk-hasan.pdf", ukuranBytes: 260000, tipeMime: "application/pdf" },
      { jenis: "Akta", namaFile: "akta-zayd.pdf", ukuranBytes: 195000, tipeMime: "application/pdf" },
      { jenis: "Pas Foto", namaFile: "foto-zayd.png", ukuranBytes: 120000, tipeMime: "image/png" },
    ],
    status: "accepted",
    catatanAdmin: "Selamat! Ananda dinyatakan LULUS seleksi Pondok Pesantren Al-Khoiriyah.",
    jadwalObservasi: "Telah selesai (16 Desember 2026)",
    biayaPendaftaran: JENJANG_MAP.ponpes.biayaPendaftaran,
    statusPembayaran: "lunas",
    createdAt: "2026-12-10T09:15:00.000Z",
  },
];

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return { url: url.replace(/\/$/, ""), serviceKey };
}

async function readLocalRecords(): Promise<SpmbRecord[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as SpmbRecord[];
  } catch {
    // Initialize file with demo records on first use
  }
  await writeLocalRecords(DEMO_RECORDS);
  return [...DEMO_RECORDS];
}

async function writeLocalRecords(records: SpmbRecord[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), "utf8");
}

function mapSupabaseRow(row: Record<string, unknown>): SpmbRecord {
  return {
    kodePendaftaran: String(row.kode_pendaftaran),
    tahunAjaran: String(row.tahun_ajaran),
    jenjang: row.jenjang as SpmbRecord["jenjang"],
    jalur: row.jalur as SpmbRecord["jalur"],
    namaAnak: String(row.nama_anak),
    tempatLahir: String(row.tempat_lahir),
    tanggalLahir: String(row.tanggal_lahir),
    namaAyah: String(row.nama_ayah),
    namaIbu: String(row.nama_ibu),
    nomorHp: String(row.nomor_hp),
    email: row.email ? String(row.email) : "",
    dokumen: Array.isArray(row.dokumen) ? (row.dokumen as SpmbRecord["dokumen"]) : [],
    status: row.status as SpmbRecord["status"],
    catatanAdmin: row.catatan_admin ? String(row.catatan_admin) : "",
    jadwalObservasi: row.jadwal_observasi ? String(row.jadwal_observasi) : null,
    biayaPendaftaran: Number(row.biaya_pendaftaran || 0),
    statusPembayaran: row.status_pembayaran as SpmbRecord["statusPembayaran"],
    createdAt: String(row.created_at),
  };
}

export async function findRegistrationByKode(kode: string): Promise<SpmbRecord | null> {
  const normalized = kode.trim().toUpperCase();
  const supa = getSupabaseConfig();

  if (supa) {
    const res = await fetch(
      `${supa.url}/rest/v1/spmb_registrations?kode_pendaftaran=eq.${encodeURIComponent(normalized)}&limit=1`,
      {
        headers: {
          apikey: supa.serviceKey,
          Authorization: `Bearer ${supa.serviceKey}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) {
      throw new Error(`Gagal mengambil data dari Supabase (${res.status}).`);
    }
    const rows = (await res.json()) as Record<string, unknown>[];
    return rows.length > 0 ? mapSupabaseRow(rows[0]) : null;
  }

  const records = await readLocalRecords();
  return records.find((r) => r.kodePendaftaran.toUpperCase() === normalized) ?? null;
}

export async function createRegistration(data: SpmbRegistrationData): Promise<SpmbRecord> {
  const year = new Date().getFullYear();
  const tahunAjaran = getTahunAjaranAktif(year);
  const biayaPendaftaran = JENJANG_MAP[data.jenjang].biayaPendaftaran;
  const supa = getSupabaseConfig();

  if (supa) {
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    const kodePendaftaran = `SPMB-${year}-${suffix}`;

    const res = await fetch(`${supa.url}/rest/v1/spmb_registrations`, {
      method: "POST",
      headers: {
        apikey: supa.serviceKey,
        Authorization: `Bearer ${supa.serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        kode_pendaftaran: kodePendaftaran,
        tahun_ajaran: tahunAjaran,
        jenjang: data.jenjang,
        jalur: data.jalur,
        nama_anak: data.namaAnak,
        tempat_lahir: data.tempatLahir,
        tanggal_lahir: data.tanggalLahir,
        nama_ayah: data.namaAyah,
        nama_ibu: data.namaIbu,
        nomor_hp: data.nomorHp,
        email: data.email || null,
        dokumen: data.dokumen,
        status: "pending",
        catatan_admin: "Formulir diterima. Silakan lakukan pembayaran biaya pendaftaran dan tunggu verifikasi panitia.",
        biaya_pendaftaran: biayaPendaftaran,
        status_pembayaran: "belum_bayar",
      }),
    });

    if (!res.ok) {
      throw new Error(`Gagal menyimpan data ke Supabase (${res.status}).`);
    }
    const rows = (await res.json()) as Record<string, unknown>[];
    return mapSupabaseRow(rows[0]);
  }

  const records = await readLocalRecords();
  const existingForYear = records.filter((r) =>
    r.kodePendaftaran.startsWith(`SPMB-${year}-`)
  );
  const nextNumber = existingForYear.length + 1;
  const kodePendaftaran = `SPMB-${year}-${String(nextNumber).padStart(4, "0")}`;

  const record: SpmbRecord = {
    kodePendaftaran,
    tahunAjaran,
    jenjang: data.jenjang,
    jalur: data.jalur,
    namaAnak: data.namaAnak,
    tempatLahir: data.tempatLahir,
    tanggalLahir: data.tanggalLahir,
    namaAyah: data.namaAyah,
    namaIbu: data.namaIbu,
    nomorHp: data.nomorHp,
    email: data.email || "",
    dokumen: data.dokumen,
    status: "pending",
    catatanAdmin:
      "Formulir diterima. Silakan lakukan pembayaran biaya pendaftaran dan tunggu verifikasi panitia.",
    jadwalObservasi: null,
    biayaPendaftaran,
    statusPembayaran: "belum_bayar",
    createdAt: new Date().toISOString(),
  };

  records.push(record);
  await writeLocalRecords(records);
  return record;
}

export function getPublicStatusView(record: SpmbRecord) {
  return {
    kodePendaftaran: record.kodePendaftaran,
    tahunAjaran: record.tahunAjaran,
    jenjang: record.jenjang,
    jalur: record.jalur,
    namaAnak: record.namaAnak,
    status: record.status,
    catatanAdmin: record.catatanAdmin,
    jadwalObservasi: record.jadwalObservasi,
    biayaPendaftaran: record.biayaPendaftaran,
    statusPembayaran: record.statusPembayaran,
    jumlahDokumen: record.dokumen.length,
    createdAt: record.createdAt,
  };
}
