"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as m from "framer-motion/m";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Upload,
  FileText,
  Trash2,
  Loader2,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";
import {
  JENJANG_LIST,
  JENJANG_MAP,
  JALUR_OPTIONS,
  SPMB_STEPS,
  formatRupiah,
  buildWhatsAppUrl,
  type JenjangKey,
} from "@/lib/site-data";
import {
  ALLOWED_DOC_TYPES,
  JENJANG_VALUES,
  spmbRegistrationSchema,
  type SpmbRegistrationInput,
} from "@/lib/spmb-schema";

const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB
const ACCEPTED_MIME = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

type DocKey = (typeof ALLOWED_DOC_TYPES)[number];

interface CreatedResult {
  kodePendaftaran: string;
  jenjang: JenjangKey;
  jalur: string;
  namaAnak: string;
  biayaPendaftaran: number;
  tahunAjaran: string;
}

const STEP_FIELDS: Record<number, FieldPath<SpmbRegistrationInput>[]> = {
  0: ["jenjang", "jalur"],
  1: ["namaAnak", "tempatLahir", "tanggalLahir", "namaAyah", "namaIbu", "nomorHp", "email"],
};

export default function SpmbDaftarForm() {
  const searchParams = useSearchParams();
  const jenjangParam = searchParams.get("jenjang")?.toLowerCase() ?? "";
  const defaultJenjang = (JENJANG_VALUES as readonly string[]).includes(jenjangParam)
    ? (jenjangParam as JenjangKey)
    : "tk";

  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<Record<DocKey, File | null>>({
    KK: null,
    Akta: null,
    "Pas Foto": null,
  });
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<CreatedResult | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    trigger,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SpmbRegistrationInput>({
    resolver: zodResolver(spmbRegistrationSchema),
    mode: "onTouched",
    defaultValues: {
      jenjang: defaultJenjang,
      jalur: "reguler",
      namaAnak: "",
      tempatLahir: "",
      tanggalLahir: "",
      namaAyah: "",
      namaIbu: "",
      nomorHp: "",
      email: "",
      dokumen: [],
    },
  });

  const watchedJenjang = useWatch({ control, name: "jenjang" }) || "tk";
  const watchedJalur = useWatch({ control, name: "jalur" }) || "reguler";
  const watchedNamaAnak = useWatch({ control, name: "namaAnak" });
  const watchedNomorHp = useWatch({ control, name: "nomorHp" });
  const jenjangDetail = JENJANG_MAP[watchedJenjang as JenjangKey] ?? JENJANG_MAP.tk;

  const handleFileChange = (docType: DocKey, file: File | null) => {
    setFileError(null);
    if (!file) {
      setFiles((prev) => ({ ...prev, [docType]: null }));
      return;
    }
    if (!ACCEPTED_MIME.includes(file.type)) {
      setFileError(`File ${docType} harus berformat JPG, PNG, WebP, atau PDF.`);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError(`Ukuran file ${docType} maksimal 2 MB.`);
      return;
    }
    setFiles((prev) => ({ ...prev, [docType]: file }));
  };

  const handleNext = async () => {
    setSubmitError(null);
    const fields = STEP_FIELDS[step];
    if (fields) {
      const valid = await trigger(fields);
      if (!valid) return;
    }
    setStep((s) => Math.min(s + 1, 2));
  };

  const handlePrev = () => {
    setSubmitError(null);
    setStep((s) => Math.max(s - 1, 0));
  };

  const onSubmit = async (values: SpmbRegistrationInput) => {
    setSubmitError(null);
    const dokumen = ALLOWED_DOC_TYPES.flatMap((jenis) => {
      const file = files[jenis];
      if (!file) return [];
      return [
        {
          jenis,
          namaFile: file.name,
          ukuranBytes: file.size,
          tipeMime: file.type,
        },
      ];
    });

    try {
      const res = await fetch("/api/spmb/daftar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, dokumen }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setSubmitError(payload?.error || "Gagal mengirim pendaftaran. Silakan periksa kembali data Anda.");
        return;
      }

      setResult(payload.data as CreatedResult);
      setStep(3);
    } catch {
      setSubmitError("Tidak dapat terhubung ke server. Pastikan server lokal sedang berjalan.");
    }
  };

  const copyKode = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.kodePendaftaran);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  const progressPercent = (step / (SPMB_STEPS.length - 1)) * 100;

  return (
    <div className="space-y-8">
      {/* Animated Progress Stepper */}
      <div className="relative px-2">
        <div className="hidden sm:block absolute left-8 right-8 top-4 h-1 bg-primary/15 rounded-full overflow-hidden">
          <m.div
            className="h-full bg-primary rounded-full"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        </div>
        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4">
          {SPMB_STEPS.map((item, idx) => {
            const done = idx < step || step === 3;
            const current = idx === step && step !== 3;
            return (
              <div key={item.number} className="flex flex-col items-center text-center gap-2">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors ${
                    done
                      ? "bg-primary-alt border-primary-alt text-white"
                      : current
                        ? "bg-primary border-primary text-white shadow-md shadow-primary/30"
                        : "bg-white border-primary/20 text-primary/60"
                  }`}
                >
                  {done ? <CheckCircle2 className="w-5 h-5" /> : item.number}
                </div>
                <span
                  className={`text-xs font-semibold leading-snug max-w-[140px] ${
                    idx <= step ? "text-primary" : "text-text-light"
                  }`}
                >
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-primary/10 space-y-6"
      >
        {step === 0 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-heading font-bold text-xl text-primary mb-1">
                1. Pilih Jenjang Pendidikan
              </h2>
              <p className="text-sm text-text-light">
                Tentukan unit pendidikan tujuan untuk calon siswa atau santri baru.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {JENJANG_LIST.map((item) => {
                const active = watchedJenjang === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setValue("jenjang", item.key, { shouldValidate: true })}
                    className={`text-left p-5 rounded-2xl border-2 transition-all ${
                      active
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-primary/15 hover:border-primary/40 bg-white"
                    }`}
                  >
                    <span className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full mb-2 ${item.badgeClass}`}>
                      {item.name}
                    </span>
                    <h3 className="font-heading font-bold text-text-dark">{item.fullName}</h3>
                    <p className="text-xs text-text-light mt-1">{item.usia} &bull; {item.fokus}</p>
                    <p className="text-xs font-semibold text-primary mt-3">
                      Formulir: {formatRupiah(item.biayaPendaftaran)}
                    </p>
                  </button>
                );
              })}
            </div>
            {errors.jenjang && (
              <p className="text-sm text-red-600">{errors.jenjang.message}</p>
            )}

            <div className="pt-2">
              <label
                htmlFor="spmb-jalur"
                className="block text-sm font-semibold text-text-dark mb-2"
              >
                Pilih Jalur Pendaftaran <span className="text-accent">*</span>
              </label>
              <div className="grid sm:grid-cols-3 gap-3">
                {JALUR_OPTIONS.map((opt) => {
                  const active = watchedJalur === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`flex flex-col gap-1 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        active
                          ? "border-primary bg-primary/5"
                          : "border-primary/15 hover:border-primary/35"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          value={opt.value}
                          {...register("jalur")}
                          className="accent-primary"
                        />
                        <span className="text-sm font-semibold text-text-dark">{opt.label}</span>
                      </div>
                      <span className="text-xs text-text-light pl-5">{opt.desc}</span>
                    </label>
                  );
                })}
              </div>
              {errors.jalur && (
                <p className="text-sm text-red-600 mt-1">{errors.jalur.message}</p>
              )}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-heading font-bold text-xl text-primary mb-1">
                2. Biodata &amp; Dokumen Persyaratan
              </h2>
              <p className="text-sm text-text-light">
                Lengkapi data calon siswa/santri {jenjangDetail.name} dengan benar.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label htmlFor="namaAnak" className="block text-sm font-medium text-[#374151] mb-1.5">
                  Nama Lengkap Anak <span className="text-accent">*</span>
                </label>
                <input
                  id="namaAnak"
                  type="text"
                  {...register("namaAnak")}
                  placeholder="Sesuai Akta Kelahiran / Kartu Keluarga"
                  className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
                />
                {errors.namaAnak && (
                  <p className="text-xs text-red-600 mt-1">{errors.namaAnak.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="tempatLahir" className="block text-sm font-medium text-[#374151] mb-1.5">
                  Tempat Lahir <span className="text-accent">*</span>
                </label>
                <input
                  id="tempatLahir"
                  type="text"
                  {...register("tempatLahir")}
                  placeholder="Contoh: Bandung"
                  className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
                />
                {errors.tempatLahir && (
                  <p className="text-xs text-red-600 mt-1">{errors.tempatLahir.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="tanggalLahir" className="block text-sm font-medium text-[#374151] mb-1.5">
                  Tanggal Lahir <span className="text-accent">*</span>
                </label>
                <input
                  id="tanggalLahir"
                  type="date"
                  {...register("tanggalLahir")}
                  className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
                />
                {errors.tanggalLahir && (
                  <p className="text-xs text-red-600 mt-1">{errors.tanggalLahir.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="namaAyah" className="block text-sm font-medium text-[#374151] mb-1.5">
                  Nama Ayah <span className="text-accent">*</span>
                </label>
                <input
                  id="namaAyah"
                  type="text"
                  {...register("namaAyah")}
                  placeholder="Nama lengkap ayah"
                  className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
                />
                {errors.namaAyah && (
                  <p className="text-xs text-red-600 mt-1">{errors.namaAyah.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="namaIbu" className="block text-sm font-medium text-[#374151] mb-1.5">
                  Nama Ibu <span className="text-accent">*</span>
                </label>
                <input
                  id="namaIbu"
                  type="text"
                  {...register("namaIbu")}
                  placeholder="Nama lengkap ibu"
                  className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
                />
                {errors.namaIbu && (
                  <p className="text-xs text-red-600 mt-1">{errors.namaIbu.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="nomorHp" className="block text-sm font-medium text-[#374151] mb-1.5">
                  Nomor WhatsApp / HP Wali <span className="text-accent">*</span>
                </label>
                <input
                  id="nomorHp"
                  type="tel"
                  {...register("nomorHp")}
                  placeholder="081234567890"
                  className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
                />
                {errors.nomorHp && (
                  <p className="text-xs text-red-600 mt-1">{errors.nomorHp.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#374151] mb-1.5">
                  Email Wali (Opsional)
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="nama@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="pt-2 border-t border-primary/10">
              <h3 className="font-heading font-bold text-base text-primary mb-1">
                Unggah Dokumen (Opsional saat uji coba, format JPG/PNG/PDF maks. 2 MB)
              </h3>
              <p className="text-xs text-text-light mb-4">
                Metadata file akan tercatat pada nomor pendaftaran Anda. Dokumen asli dapat dibawa saat observasi.
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                {ALLOWED_DOC_TYPES.map((doc) => {
                  const file = files[doc];
                  return (
                    <div
                      key={doc}
                      className="rounded-xl border border-dashed border-primary/30 bg-bg-warm/60 p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-text-dark">{doc}</span>
                        {file && (
                          <button
                            type="button"
                            onClick={() => handleFileChange(doc, null)}
                            className="text-red-500 hover:text-red-700 p-1"
                            aria-label={`Hapus file ${doc}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      {file ? (
                        <div className="flex items-center gap-2 text-xs text-primary bg-primary/10 rounded-lg p-2">
                          <FileText className="w-4 h-4 shrink-0" />
                          <span className="truncate">{file.name}</span>
                        </div>
                      ) : (
                        <label className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg border border-primary/15 bg-white hover:bg-primary/5 cursor-pointer transition-colors text-xs text-primary font-medium">
                          <Upload className="w-4 h-4" />
                          <span>Pilih File</span>
                          <input
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp,.pdf"
                            className="hidden"
                            onChange={(e) => handleFileChange(doc, e.target.files?.[0] ?? null)}
                          />
                        </label>
                      )}
                    </div>
                  );
                })}
              </div>
              {fileError && (
                <p className="text-xs text-red-600 mt-2">{fileError}</p>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-heading font-bold text-xl text-primary mb-1">
                3. Konfirmasi &amp; Kirim Pendaftaran
              </h2>
              <p className="text-sm text-text-light">
                Periksa kembali ringkasan pendaftaran sebelum mengirim ke sistem SPMB.
              </p>
            </div>

            <div className="rounded-2xl bg-bg-warm border border-primary/10 p-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-primary/10 pb-2">
                <span className="text-text-light">Jenjang Tujuan</span>
                <span className="font-semibold text-text-dark">{jenjangDetail.fullName}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-primary/10 pb-2">
                <span className="text-text-light">Jalur Pendaftaran</span>
                <span className="font-semibold text-text-dark capitalize">{watchedJalur}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-primary/10 pb-2">
                <span className="text-text-light">Nama Calon Siswa/Santri</span>
                <span className="font-semibold text-text-dark">{watchedNamaAnak || "-"}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-primary/10 pb-2">
                <span className="text-text-light">Nomor WhatsApp Wali</span>
                <span className="font-semibold text-text-dark">{watchedNomorHp || "-"}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-primary/10 pb-2">
                <span className="text-text-light">Dokumen Dilampirkan</span>
                <span className="font-semibold text-text-dark">
                  {ALLOWED_DOC_TYPES.filter((d) => files[d]).length} dari {ALLOWED_DOC_TYPES.length} berkas
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-1 text-base">
                <span className="font-heading font-bold text-text-dark">Biaya Formulir</span>
                <span className="font-heading font-bold text-primary">
                  {formatRupiah(jenjangDetail.biayaPendaftaran)}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-accent/10 border border-accent/25 p-4 text-xs sm:text-sm text-text-dark">
              <strong>Informasi Pembayaran:</strong> Setelah formulir dikirim, Anda akan mendapatkan
              <strong> Nomor Pendaftaran</strong>. Pembayaran biaya formulir dapat dikonfirmasi
              melalui transfer/QRIS ke panitia SPMB (integrasi otomatis Midtrans tersedia pada tahap produksi).
            </div>

            {submitError && (
              <div className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}
          </div>
        )}

        {step === 3 && result && (
          <div className="text-center space-y-6 py-4">
            <div className="w-16 h-16 rounded-full bg-primary-alt/15 text-primary-alt flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-2xl text-primary mb-2">
                Pendaftaran Berhasil Dikirim!
              </h2>
              <p className="text-sm text-text-light max-w-md mx-auto">
                Simpan nomor pendaftaran di bawah ini untuk memantau status verifikasi berkas dan
                jadwal observasi ananda <strong>{result.namaAnak}</strong>.
              </p>
            </div>

            <div className="max-w-sm mx-auto rounded-2xl bg-bg-warm border-2 border-primary/20 p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-light">
                Nomor Pendaftaran Anda
              </p>
              <div className="flex items-center justify-center gap-2">
                <span className="font-heading font-bold text-2xl text-primary tracking-wide">
                  {result.kodePendaftaran}
                </span>
                <button
                  type="button"
                  onClick={copyKode}
                  className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  aria-label="Salin nomor pendaftaran"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-text-light">
                Tahun Ajaran {result.tahunAjaran} &bull; {JENJANG_MAP[result.jenjang].fullName}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href={`/spmb/cek-status?kode=${encodeURIComponent(result.kodePendaftaran)}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-hover transition-colors touch-target"
              >
                Cek Status Pendaftaran <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Assalamu'alaikum Admin SPMB Al-Khoiriyah. Saya telah mendaftar dengan nomor ${result.kodePendaftaran} atas nama ${result.namaAnak} (${JENJANG_MAP[result.jenjang].name}). Mohon info konfirmasi pembayaran.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white text-sm font-semibold rounded-full hover:bg-[#1EB255] transition-colors touch-target"
              >
                Konfirmasi via WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        {step < 3 && (
          <div className="flex items-center justify-between pt-5 border-t border-primary/10">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 0 || isSubmitting}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-text-light hover:text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors touch-target"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali
            </button>

            {step < 2 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-7 py-3 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-hover transition-colors touch-target"
              >
                Lanjut <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-7 py-3 bg-accent text-white text-sm font-semibold rounded-xl hover:bg-accent-hover disabled:opacity-60 transition-colors touch-target"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Mengirim...
                  </>
                ) : (
                  <>
                    Kirim Pendaftaran <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
