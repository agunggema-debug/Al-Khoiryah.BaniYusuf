import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Star } from "lucide-react";
import { JENJANG_MAP, formatRupiah } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Madrasah Ibtidaiyah (MI)",
  description:
    "Profil MI Al-Khoiriyah: keseimbangan akademik umum, tahfidz Juz 30 & 29, ekstrakurikuler, prestasi, dan info SPMB.",
};

const PRESTASI = [
  "Juara 1 Lomba MTQ / Tilawah Al-Qur'an Tingkat Kabupaten",
  "Juara 2 Lomba Cerdas Cermat PAI Tingkat Provinsi",
  "Akreditasi A untuk jenjang Madrasah Ibtidaiyah",
];

export default function MI() {
  const info = JENJANG_MAP.mi;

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
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-sm border border-accent/25 mb-5">
              <Image
                src={info.logo}
                alt="Logo MI Al-Khoiriyah"
                width={64}
                height={64}
                className="w-14 h-14 object-contain"
              />
            </div>
            <h1 className="text-responsive-h2 font-heading font-bold text-primary mb-3">
              Madrasah Ibtidaiyah (MI)
            </h1>
            <p className="text-base sm:text-lg text-[#374151] max-w-2xl mx-auto">
              {info.desc}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10">
                <h2 className="font-heading font-bold text-xl text-primary mb-4">
                  Program Unggulan
                </h2>
                <ul className="space-y-3 text-sm text-text-dark">
                  {info.keunggulan.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent-hover mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent-hover mt-0.5 shrink-0" />
                    <span>Pembiasaan ibadah rutin (sholat Dhuha, Dzuhur berjamaah &amp; PHBI)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10">
                <h2 className="font-heading font-bold text-xl text-primary mb-4">
                  Prestasi &amp; Capaian
                </h2>
                <ul className="space-y-3 text-sm text-text-dark">
                  {PRESTASI.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Star className="w-4 h-4 text-accent mt-0.5 shrink-0 fill-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10 h-fit">
              <h2 className="font-heading font-bold text-xl text-primary mb-5">
                Ekstrakurikuler &amp; Ringkasan Biaya
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {["Pramuka", "Olahraga", "Seni Islami", "Bahasa Arab"].map((item) => (
                  <div
                    key={item}
                    className="aspect-[4/3] bg-gradient-to-br from-accent/15 to-primary/10 rounded-xl flex items-center justify-center text-text-dark text-sm font-semibold px-3 text-center"
                  >
                    {item}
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
                  href="/spmb/daftar?jenjang=mi"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white text-sm font-semibold rounded-full hover:bg-accent-hover transition-colors"
                >
                  Daftar MI Sekarang <ArrowRight className="w-4 h-4" />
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
      </section>
    </div>
  );
}
