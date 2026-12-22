"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Clock,
  CheckCircle2,
  AlertCircle,
  Award,
  Loader2,
  Calendar,
  FileText,
} from "lucide-react";
import { JENJANG_MAP, formatRupiah, buildWhatsAppUrl, type JenjangKey } from "@/lib/site-data";
import type { SpmbStatus, SpmbPaymentStatus } from "@/lib/spmb-schema";

interface StatusData {
  kodePendaftaran: string;
  tahunAjaran: string;
  jenjang: JenjangKey;
  jalur: string;
  namaAnak: string;
  status: SpmbStatus;
  catatanAdmin: string;
  jadwalObservasi: string | null;
  biayaPendaftaran: number;
  statusPembayaran: SpmbPaymentStatus;
  jumlahDokumen: number;
  createdAt: string;
}

const STATUS_META: Record<
  SpmbStatus,
  { label: string; desc: string; badgeClass: string; iconBg: string }
> = {
  pending: {
    label: "Menunggu Verifikasi",
    desc: "Berkas sedang dalam antrean pengecekan panitia SPMB.",
    badgeClass: "bg-accent/15 text-accent-hover",
    iconBg: "bg-accent/15 text-accent-hover",
  },
  verified: {
    label: "Berkas Terverifikasi",
    desc: "Berkas telah lolos verifikasi administrasi. Silakan hadir sesuai jadwal observasi.",
    badgeClass: "bg-primary/15 text-primary",
    iconBg: "bg-primary/15 text-primary",
  },
  accepted: {
    label: "Dinyatakan Lulus",
    desc: "Selamat! Calon siswa/santri dinyatakan diterima di Yayasan Al-Khoiriyah.",
    badgeClass: "bg-primary-alt/15 text-primary",
    iconBg: "bg-primary-alt/15 text-primary-alt",
  },
  rejected: {
    label: "Perlu Perbaikan / Ditolak",
    desc: "Berkas belum memenuhi persyaratan. Silakan hubungi panitia SPMB.",
    badgeClass: "bg-red-100 text-red-700",
    iconBg: "bg-red-100 text-red-600",
  },
};

const PAYMENT_LABEL: Record<SpmbPaymentStatus, string> = {
  belum_bayar: "Belum Dibayar",
  menunggu_konfirmasi: "Menunggu Konfirmasi",
  lunas: "Lunas",
};

const DEMO_CODES = ["SPMB-2026-0001", "SPMB-2026-0002", "SPMB-2026-0003"];

export default function SpmbStatusChecker() {
  const searchParams = useSearchParams();
  const initialKode = searchParams.get("kode") ?? "";

  const [inputKode, setInputKode] = useState(initialKode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<StatusData | null>(null);

  const fetchStatus = useCallback(async (rawKode: string) => {
    const trimmed = rawKode.trim().toUpperCase();
    if (!trimmed) {
      setError("Masukkan nomor pendaftaran terlebih dahulu.");
      return;
    }

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch(`/api/spmb/status?kode=${encodeURIComponent(trimmed)}`);
      const payload = await res.json();

      if (!res.ok) {
        setError(payload?.error || "Data pendaftaran tidak ditemukan.");
        return;
      }

      setData(payload.data as StatusData);
    } catch {
      setError("Gagal terhubung ke server. Pastikan server lokal sedang berjalan.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const trimmed = initialKode.trim().toUpperCase();
    if (!trimmed) return;

    const controller = new AbortController();
    fetch(`/api/spmb/status?kode=${encodeURIComponent(trimmed)}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        const payload = await res.json();
        if (!res.ok) {
          setError(payload?.error || "Data pendaftaran tidak ditemukan.");
          setData(null);
          return;
        }
        setError(null);
        setData(payload.data as StatusData);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("Gagal terhubung ke server. Pastikan server lokal sedang berjalan.");
      });

    return () => controller.abort();
  }, [initialKode]);

  const meta = data ? STATUS_META[data.status] : null;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-primary/10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchStatus(inputKode);
          }}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="kode-pendaftaran"
              className="block text-sm font-semibold text-text-dark mb-2"
            >
              Nomor Pendaftaran <span className="text-accent">*</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-text-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="kode-pendaftaran"
                  type="text"
                  value={inputKode}
                  onChange={(e) => setInputKode(e.target.value.toUpperCase())}
                  placeholder="Contoh: SPMB-2026-0001"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm uppercase tracking-wide"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-hover disabled:opacity-60 transition-colors touch-target shrink-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Mencari...
                  </>
                ) : (
                  "Cek Status"
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-text-light">
            <span>Contoh kode simulasi:</span>
            {DEMO_CODES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setInputKode(code);
                  fetchStatus(code);
                }}
                className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-semibold hover:bg-primary/20 transition-colors"
              >
                {code}
              </button>
            ))}
          </div>
        </form>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 p-5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Pencarian Belum Berhasil</p>
            <p className="mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {data && meta && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-primary/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 border-b border-primary/10">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${meta.iconBg}`}>
              {data.status === "accepted" ? (
                <Award className="w-8 h-8" />
              ) : data.status === "verified" ? (
                <CheckCircle2 className="w-8 h-8" />
              ) : data.status === "rejected" ? (
                <AlertCircle className="w-8 h-8" />
              ) : (
                <Clock className="w-8 h-8" />
              )}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading font-bold text-lg text-primary">
                  {data.kodePendaftaran}
                </span>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${meta.badgeClass}`}>
                  {meta.label}
                </span>
              </div>
              <p className="text-sm font-medium text-text-dark">{data.namaAnak}</p>
              <p className="text-xs text-text-light">{meta.desc}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl bg-bg-warm p-4 border border-primary/10">
              <p className="text-xs text-text-light mb-1">Unit &amp; Jalur</p>
              <p className="font-semibold text-text-dark capitalize">
                {JENJANG_MAP[data.jenjang].fullName} &bull; {data.jalur}
              </p>
            </div>
            <div className="rounded-xl bg-bg-warm p-4 border border-primary/10">
              <p className="text-xs text-text-light mb-1">Status Pembayaran Formulir</p>
              <p className="font-semibold text-text-dark">
                {PAYMENT_LABEL[data.statusPembayaran]} ({formatRupiah(data.biayaPendaftaran)})
              </p>
            </div>
            <div className="rounded-xl bg-bg-warm p-4 border border-primary/10 flex items-start gap-2.5">
              <FileText className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-text-light mb-0.5">Kelengkapan Berkas</p>
                <p className="font-semibold text-text-dark">
                  {data.jumlahDokumen} dokumen terlampir
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-bg-warm p-4 border border-primary/10 flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-text-light mb-0.5">Jadwal Observasi / Wawancara</p>
                <p className="font-semibold text-text-dark">
                  {data.jadwalObservasi || "Menunggu penjadwalan panitia"}
                </p>
              </div>
            </div>
          </div>

          {data.catatanAdmin && (
            <div className="rounded-xl bg-primary/5 border border-primary/15 p-4 text-sm text-text-dark">
              <p className="text-xs font-semibold text-primary mb-1">Catatan Panitia SPMB</p>
              <p>{data.catatanAdmin}</p>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(
                `Assalamu'alaikum Admin SPMB. Saya ingin menanyakan status pendaftaran ${data.kodePendaftaran} atas nama ${data.namaAnak}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white text-sm font-semibold rounded-xl hover:bg-[#1EB255] transition-colors"
            >
              Hubungi Panitia via WhatsApp
            </a>
            <Link
              href="/spmb/daftar"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-primary/20 text-primary text-sm font-semibold rounded-xl hover:bg-primary/5 transition-colors"
            >
              Daftar Calon Siswa Lain
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
