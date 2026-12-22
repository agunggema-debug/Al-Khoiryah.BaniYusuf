import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { JENJANG_MAP, formatRupiah } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Taman Kanak-Kanak (TK)",
  description:
    "Profil TK Al-Khoiriyah: pendekatan bermain sambil belajar, pengenalan karakter Islami, jadwal harian, dan info SPMB.",
};

const JADWAL_HARIAN = [
  { waktu: "07.30 - 08.00", kegiatan: "Penyambutan, kegiatan pagi & doa bersama" },
  { waktu: "08.00 - 10.00", kegiatan: "Pembelajaran inti sentra & iqro'" },
  { waktu: "10.00 - 10.30", kegiatan: "Istirahat, adab makan & snack sehat" },
  { waktu: "10.30 - 12.00", kegiatan: "Kegiatan kreatif, motorik & bermain ceria" },
];

export default function TK() {
  const info = JENJANG_MAP.tk;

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
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-sm border border-primary/15 mb-5">
              <Image
                src={info.logo}
                alt="Logo TK Al-Khoiriyah"
                width={64}
                height={64}
                className="w-14 h-14 object-contain"
              />
            </div>
            <h1 className="text-responsive-h2 font-heading font-bold text-primary mb-3">
              Taman Kanak-Kanak (TK)
            </h1>
            <p className="text-base sm:text-lg text-[#374151] max-w-2xl mx-auto">
              {info.desc}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10">
                <h2 className="font-heading font-bold text-xl text-primary mb-4">
                  Kurikulum Bermain &amp; Karakter Islami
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
                  Jadwal Harian
                </h2>
                <div className="space-y-3 text-sm">
                  {JADWAL_HARIAN.map((row) => (
                    <div
                      key={row.waktu}
                      className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-primary/10 pb-2.5 last:border-0"
                    >
                      <span className="font-semibold text-primary shrink-0">{row.waktu}</span>
                      <span className="text-text-light sm:text-right">{row.kegiatan}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10">
                <h2 className="font-heading font-bold text-xl text-primary mb-5">
                  Ringkasan Biaya &amp; Kegiatan TK
                </h2>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {["Sentra Balok", "Kelas Iqro'", "Seni & Kriya", "Outbound Alam"].map((label) => (
                    <div
                      key={label}
                      className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-accent/15 rounded-xl flex items-center justify-center text-primary text-sm font-semibold px-3 text-center"
                    >
                      {label}
                    </div>
                  ))}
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
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/spmb/daftar?jenjang=tk"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white text-sm font-semibold rounded-full hover:bg-accent-hover transition-colors"
                  >
                    Daftar TK Sekarang <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/fasilitas-dan-galeri"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-primary hover:underline"
                  >
                    Lihat Semua Galeri &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
