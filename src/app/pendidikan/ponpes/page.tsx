import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { JENJANG_MAP, formatRupiah } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Pondok Pesantren (Ponpes)",
  description:
    "Profil Pondok Pesantren Al-Khoiriyah Bani Yusuf Al-Masum: program diniyah, kitab kuning, tahfidz 30 Juz, fasilitas asrama, dan aturan kunjungan.",
};

const FASILITAS_ASRAMA = [
  "Asrama putra dan putri terpisah dengan pengawasan 24 jam",
  "Kamar tidur nyaman, bersih, dan lingkungan aman",
  "Program makan sehat dan bergizi 3 kali sehari",
  "Masjid, ruang tahfidz, dan perpustakaan pesantren",
];

export default function Ponpes() {
  const info = JENJANG_MAP.ponpes;

  return (
    <div className="min-h-screen bg-bg-warm">
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/pendidikan"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Unit Pendidikan
          </Link>

          <div className="text-center mb-14">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-sm border border-primary-alt/25 mb-5">
              <Image
                src={info.logo}
                alt="Logo Pondok Pesantren Al-Khoiriyah"
                width={64}
                height={64}
                className="w-14 h-14 object-contain"
              />
            </div>
            <h1 className="text-responsive-h2 font-heading font-bold text-primary mb-3">
              Pondok Pesantren (Ponpes)
            </h1>
            <p className="text-base sm:text-lg text-[#374151] max-w-2xl mx-auto">
              {info.desc}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10">
                <h2 className="font-heading font-bold text-xl text-primary mb-4">
                  Program Kepesantrenan
                </h2>
                <ul className="space-y-3 text-sm text-text-dark">
                  {info.keunggulan.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary-alt mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10">
                <h2 className="font-heading font-bold text-xl text-primary mb-4">
                  Fasilitas Asrama
                </h2>
                <ul className="space-y-3 text-sm text-text-dark">
                  {FASILITAS_ASRAMA.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary-alt mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10 h-fit">
              <h2 className="font-heading font-bold text-xl text-primary mb-5">
                Aturan Kunjungan &amp; Estimasi Biaya
              </h2>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between gap-4 border-b border-primary/10 pb-2.5">
                  <span className="text-text-light">Hari Kunjungan</span>
                  <span className="font-semibold text-text-dark">Sabtu &amp; Minggu</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-primary/10 pb-2.5">
                  <span className="text-text-light">Waktu Kunjungan</span>
                  <span className="font-semibold text-text-dark">08.00 - 16.00 WIB</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-primary/10 pb-2.5">
                  <span className="text-text-light">Ketentuan</span>
                  <span className="font-semibold text-text-dark text-right">
                    Berpakaian rapi &amp; lapor pos pengurus
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-sm bg-bg-warm rounded-xl p-4 border border-primary/10 mb-6">
                <div className="flex justify-between">
                  <span className="text-text-light">Biaya Formulir</span>
                  <span className="font-semibold">{formatRupiah(info.biayaPendaftaran)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light">SPP Bulanan</span>
                  <span className="font-semibold">{formatRupiah(info.sppPerBulan)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light">Asrama &amp; Makan / bulan</span>
                  <span className="font-semibold">{formatRupiah(info.biayaAsramaPerBulan)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/spmb/daftar?jenjang=ponpes"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white text-sm font-semibold rounded-full hover:bg-accent-hover transition-colors"
                >
                  Daftar Ponpes Sekarang <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/fasilitas-dan-galeri"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-primary hover:underline"
                >
                  Lihat Fasilitas Asrama &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
