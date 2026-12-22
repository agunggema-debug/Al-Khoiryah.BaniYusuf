import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText, CreditCard, CalendarCheck, ListChecks, CheckCircle2, ClipboardList } from "lucide-react";
import { SPMB_STEPS, getTahunAjaranAktif } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Alur & Syarat SPMB",
  description: "Langkah pendaftaran 4 tahap, persyaratan umum, dan dokumen wajib SPMB Yayasan Al-Khoiriyah Bani Yusuf Al-Masum.",
};

const STEP_ICONS = [<ClipboardList key="1" className="w-5 h-5" />, <FileText key="2" className="w-5 h-5" />, <CreditCard key="3" className="w-5 h-5" />, <CalendarCheck key="4" className="w-5 h-5" />];

const SYARAT_UMUM = [
  "Mengisi Formulir Pendaftaran.",
  "Fotocopy Akta Kelahiran dan Kartu Keluarga.",
  "Pas Foto 3x4 (4 Lembar).",
  "Fotocopy Kartu KIP/KPS/PKH (jika ada).",
  "Fotocopy Ijazah RA/TK (2 Lembar).",
  "Fotocopy Raport dilegalisir dan surat pindah (bagi siswa pindahan).",
];

const DOKUMEN = [
  { nama: "Kartu Keluarga (KK)", ket: "Format JPG/PNG/PDF, maks. 2 MB" },
  { nama: "Akta Kelahiran", ket: "Format JPG/PNG/PDF, maks. 2 MB" },
  { nama: "Pas Foto Terbaru", ket: "Background merah/biru, maks. 2 MB" },
];

export default function AlurDanSyarat() {
  const tahunAjaran = getTahunAjaranAktif();

  return (
    <div className="min-h-screen bg-bg-warm">
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Link href="/spmb" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline mb-8">
            <ArrowLeft className="w-4 h-4" /> Kembali ke Portal SPMB
          </Link>

          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-accent-hover mb-2">Panduan SPMB {tahunAjaran}</span>
            <h1 className="text-responsive-h2 font-heading font-bold text-primary mb-4">Alur &amp; Syarat Pendaftaran</h1>
            <p className="text-base sm:text-lg text-[#374151] max-w-2xl mx-auto">Simak alur pendaftaran 4 langkah dan persyaratan dokumen sebelum mengisi formulir online.</p>
          </div>

          <div className="mb-14">
            <h2 className="font-heading font-bold text-xl text-primary mb-8 text-center">Alur Pendaftaran 4 Langkah</h2>
            <div className="relative">
              <div className="hidden md:block absolute inset-x-10 top-5 h-0.5 bg-primary/20" />
              <div className="relative grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                {SPMB_STEPS.map((step, idx) => (
                  <div key={step.number} className="bg-white rounded-2xl p-6 shadow-sm border border-primary/10 text-center">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-3 shadow-md shadow-primary/25 font-bold">{step.number}</div>
                    <div className="flex justify-center mb-2 text-primary">{STEP_ICONS[idx]}</div>
                    <h3 className="font-heading font-bold text-primary text-sm mb-2">{step.title}</h3>
                    <p className="text-xs text-text-light leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-7 sm:p-8 shadow-sm border border-primary/10 space-y-6">
              <div>
                <h2 className="font-heading font-bold text-xl text-primary mb-4 flex items-center gap-2">
                  <ListChecks className="w-5 h-5" /> Syarat Umum
                </h2>
                <ul className="space-y-3 text-sm text-text-dark">
                  {SYARAT_UMUM.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary-alt mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-heading font-bold text-lg text-primary mb-3">Dokumen yang Diperlukan</h3>
                <div className="space-y-2.5">
                  {DOKUMEN.map((doc) => (
                    <div key={doc.nama} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-bg-warm border border-primary/10 text-sm">
                      <span className="font-semibold text-text-dark">{doc.nama}</span>
                      <span className="text-xs text-text-light text-right">{doc.ket}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-primary rounded-2xl p-7 sm:p-8 text-white islamic-accent flex flex-col justify-between gap-6">
              <div className="relative z-10 space-y-4">
                <h2 className="font-heading font-bold text-2xl">Langkah Selanjutnya</h2>
                <p className="text-sm text-white/85 leading-relaxed">
                  Setelah menyiapkan persyaratan di atas, silakan isi formulir pendaftaran online. Sistem akan menerbitkan nomor pendaftaran otomatis yang dapat digunakan pada halaman Cek Status.
                </p>
              </div>
              <div className="relative z-10 space-y-3">
                <Link href="/spmb/daftar" className="flex items-center justify-center gap-2 w-full px-7 py-4 bg-accent text-white font-semibold rounded-full hover:bg-accent-hover transition-colors">
                  Isi Formulir SPMB <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/spmb" className="block text-center text-sm text-white/85 hover:text-white transition-colors">
                  Lihat Matriks Perbandingan &amp; Kalkulator Biaya
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
