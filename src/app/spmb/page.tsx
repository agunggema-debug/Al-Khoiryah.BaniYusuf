import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import IslamicDivider from "@/components/islamic-divider";
import KalkulatorBiaya from "@/components/kalkulator-biaya";
import { JENJANG_LIST, SPMB_STEPS, formatRupiah, getTahunAjaranAktif } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Portal SPMB Terpadu",
  description:
    "Portal Sistem Penerimaan Siswa Baru (SPMB) TK, MI, dan Pondok Pesantren Yayasan Al-Khoiriyah Bani Yusuf Al-Masum.",
};

export default function SPMB() {
  const tahunAjaran = getTahunAjaranAktif();

  return (
    <div className="min-h-screen bg-bg-warm">
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
              Tahun Ajaran {tahunAjaran}
            </span>
            <h1 className="text-responsive-h2 font-heading font-bold text-primary">
              Penerimaan Siswa Baru (SPMB)
            </h1>
            <IslamicDivider />
            <p className="text-base sm:text-lg text-[#374151] max-w-2xl mx-auto pt-1">
              Satu pintu pendaftaran untuk unit TK, MI, dan Pondok Pesantren. Mudah, transparan,
              dan dapat dipantau secara online.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-7">
              <Link
                href="/spmb/daftar"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-white text-sm font-semibold rounded-full hover:bg-accent-hover transition-colors touch-target"
              >
                Mulai Daftar Online <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/spmb/cek-status"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white border border-primary/20 text-primary text-sm font-semibold rounded-full hover:bg-primary/5 transition-colors touch-target"
              >
                <Search className="w-4 h-4" /> Cek Status Pendaftaran
              </Link>
            </div>
          </div>

          {/* Matriks Perbandingan */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-primary/10 mb-14">
            <h2 className="font-heading font-bold text-xl mb-5 text-primary">
              Matriks Perbandingan Program
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[600px]">
                <thead>
                  <tr className="border-b border-primary/20 text-text-light">
                    <th className="pb-3 pr-4 font-semibold">Aspek</th>
                    {JENJANG_LIST.map((j) => (
                      <th key={j.key} className="pb-3 px-4 font-heading font-bold text-primary">
                        {j.name} ({j.fullName})
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10">
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-text-dark">Usia Masuk</td>
                    {JENJANG_LIST.map((j) => (
                      <td key={j.key} className="py-3.5 px-4 text-text-light">{j.usia}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-text-dark">Fokus Kurikulum</td>
                    {JENJANG_LIST.map((j) => (
                      <td key={j.key} className="py-3.5 px-4 text-text-light">{j.fokus}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-text-dark">Target Tahfidz</td>
                    {JENJANG_LIST.map((j) => (
                      <td key={j.key} className="py-3.5 px-4 text-text-light">{j.tahfidz}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-text-dark">Asrama</td>
                    {JENJANG_LIST.map((j) => (
                      <td key={j.key} className="py-3.5 px-4 text-text-light">{j.asrama}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-text-dark">Biaya Formulir</td>
                    {JENJANG_LIST.map((j) => (
                      <td key={j.key} className="py-3.5 px-4 font-semibold text-primary">
                        {formatRupiah(j.biayaPendaftaran)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-text-dark">Gelombang Pendaftaran</td>
                    {JENJANG_LIST.map((j) => (
                      <td key={j.key} className="py-3.5 px-4 text-xs text-text-light">
                        {j.gelombang}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Kalkulator */}
          <div className="mb-14 max-w-3xl mx-auto">
            <KalkulatorBiaya />
          </div>

          {/* Alur 4 Langkah */}
          <div className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
              <h2 className="font-heading font-bold text-2xl text-primary">
                Alur Pendaftaran 4 Langkah
              </h2>
              <Link
                href="/spmb/alur-dan-syarat"
                className="text-sm font-semibold text-primary hover:underline"
              >
                Lihat Detail Alur &amp; Syarat &rarr;
              </Link>
            </div>
            <div className="relative">
              <div className="hidden md:block absolute inset-x-12 top-5 h-0.5 bg-primary/20" />
              <div className="relative grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                {SPMB_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-primary/10 text-center md:text-left"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center mx-auto md:mx-0 mb-4 shadow-md shadow-primary/25 font-bold">
                      {step.number}
                    </div>
                    <h3 className="font-heading font-bold text-primary mb-2">{step.title}</h3>
                    <p className="text-sm text-text-light leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-primary rounded-3xl p-8 sm:p-10 text-white text-center islamic-accent">
            <div className="relative z-10 max-w-xl mx-auto space-y-4">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl">
                Siap Mendaftarkan Putra-Putri Anda?
              </h2>
              <p className="text-white/85 text-sm sm:text-base">
                Lengkapi formulir online dalam beberapa menit dan pantau status verifikasi berkas secara real-time.
              </p>
              <div className="pt-2">
                <Link
                  href="/spmb/daftar"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white text-base font-semibold rounded-full hover:bg-accent-hover transition-all hover:-translate-y-0.5 hover:shadow-xl shadow-accent/30"
                >
                  Mulai Pendaftaran <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
