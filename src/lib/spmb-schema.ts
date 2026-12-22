import { z } from "zod";

export const JENJANG_VALUES = ["tk", "mi", "ponpes"] as const;
export const JALUR_VALUES = ["reguler", "prestasi", "afirmasi"] as const;
export const STATUS_VALUES = ["pending", "verified", "rejected", "accepted"] as const;
export const PAYMENT_STATUS_VALUES = [
  "belum_bayar",
  "menunggu_konfirmasi",
  "lunas",
] as const;

export const ALLOWED_DOC_TYPES = ["KK", "Akta", "Pas Foto"] as const;

export const documentMetaSchema = z.object({
  jenis: z.enum(ALLOWED_DOC_TYPES),
  namaFile: z.string().min(1).max(200),
  ukuranBytes: z.number().int().nonnegative().max(2 * 1024 * 1024, {
    error: "Ukuran file maksimal 2 MB.",
  }),
  tipeMime: z.string().min(1).max(100),
});

export const spmbRegistrationSchema = z.object({
  jenjang: z.enum(JENJANG_VALUES, {
    error: "Silakan pilih jenjang pendidikan.",
  }),
  jalur: z.enum(JALUR_VALUES, {
    error: "Silakan pilih jalur pendaftaran.",
  }),
  namaAnak: z
    .string()
    .trim()
    .min(3, "Nama lengkap anak minimal 3 karakter.")
    .max(120, "Nama terlalu panjang."),
  tempatLahir: z
    .string()
    .trim()
    .min(2, "Tempat lahir wajib diisi.")
    .max(80, "Tempat lahir terlalu panjang."),
  tanggalLahir: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal lahir tidak valid (YYYY-MM-DD)."),
  namaAyah: z
    .string()
    .trim()
    .min(2, "Nama ayah wajib diisi.")
    .max(120, "Nama ayah terlalu panjang."),
  namaIbu: z
    .string()
    .trim()
    .min(2, "Nama ibu wajib diisi.")
    .max(120, "Nama ibu terlalu panjang."),
  nomorHp: z
    .string()
    .trim()
    .regex(/^(08|628|\+628)\d{7,12}$/, "Masukkan nomor WhatsApp/HP Indonesia yang valid (contoh: 081234567890)."),
  email: z
    .union([z.literal(""), z.email({ error: "Format email tidak valid." })])
    .optional(),
  dokumen: z.array(documentMetaSchema).max(5).default([]),
});

export type SpmbRegistrationInput = z.input<typeof spmbRegistrationSchema>;
export type SpmbRegistrationData = z.output<typeof spmbRegistrationSchema>;

export type SpmbStatus = (typeof STATUS_VALUES)[number];
export type SpmbPaymentStatus = (typeof PAYMENT_STATUS_VALUES)[number];

export interface SpmbRecord {
  kodePendaftaran: string;
  tahunAjaran: string;
  jenjang: (typeof JENJANG_VALUES)[number];
  jalur: (typeof JALUR_VALUES)[number];
  namaAnak: string;
  tempatLahir: string;
  tanggalLahir: string;
  namaAyah: string;
  namaIbu: string;
  nomorHp: string;
  email: string;
  dokumen: z.output<typeof documentMetaSchema>[];
  status: SpmbStatus;
  catatanAdmin: string;
  jadwalObservasi: string | null;
  biayaPendaftaran: number;
  statusPembayaran: SpmbPaymentStatus;
  createdAt: string;
}

export const kodeLookupSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^SPMB-\d{4}-\d{4}$/, "Format nomor pendaftaran: SPMB-YYYY-XXXX (contoh: SPMB-2026-0001).");
