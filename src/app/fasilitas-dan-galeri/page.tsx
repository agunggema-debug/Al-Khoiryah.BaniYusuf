import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Users, Bed, BookOpen, Compass, Utensils, ArrowRight } from "lucide-react";
import IslamicDivider from "@/components/islamic-divider";
import GaleriClient from "@/components/galeri-client";
import { FASILITAS_LIST } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Fasilitas & Galeri",
  description:
    "Jelajahi fasilitas belajar, asrama, masjid, serta galeri kegiatan TK, MI, dan Pondok Pesantren Yayasan Al-Khoiriyah.",
};

const FASILITAS_ICONS = [
  <Building2 key="kelas" className="w-6 h-6" />,
  <BookOpen key="perpus" className="w-6 h-6" />,
  <Users key="lab" className="w-6 h-6" />,
  <Bed key="asrama" className="w-6 h-6" />,
  <Compass key="masjid" className="w-6 h-6" />,
  <Utensils key="kantin" className="w-6 h-6" />,
];

export default function FasilitasGaleri() {
  return (
    <div className="min-h-screen bg-bg-warm">
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
              Sarana &amp; Dokumentasi
            </span>
            <h1 className="text-responsive-h2 font-heading font-bold text-primary">
              Fasilitas &amp; Galeri
            </h1>
            <IslamicDivider />
            <p className="text-base sm:text-lg text-[#374151] max-w-2xl mx-auto pt-1">
              Jelajahi fasilitas lengkap yang kami sediakan untuk mendukung proses pembelajaran
              dan perkembangan anak Anda.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {FASILITAS_LIST.map((item, idx) => (
              <div
                key={item.name}
                className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10 text-center islamic-card"
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 bg-primary/10 text-primary">
                  {FASILITAS_ICONS[idx % FASILITAS_ICONS.length]}
                </div>
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-accent/15 text-accent-hover mb-2">
                  {item.category}
                </span>
                <h2 className="font-heading font-bold text-lg text-text-dark mb-2">
                  {item.name}
                </h2>
                <p className="text-sm text-text-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mb-16">
            <GaleriClient />
          </div>

          <div className="bg-primary rounded-3xl p-8 sm:p-10 text-white text-center islamic-accent">
            <div className="relative z-10 max-w-xl mx-auto space-y-4">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl">
                Ingin Melihat Lingkungan Secara Langsung?
              </h2>
              <p className="text-white/85 text-sm sm:text-base">
                Jadwalkan kunjungan ke kampus dan asrama kami untuk berkonsultasi langsung bersama
                tim penerimaan siswa baru.
              </p>
              <div className="pt-2">
                <Link
                  href="/kontak"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white text-base font-semibold rounded-full hover:bg-accent-hover transition-colors"
                >
                  Jadwalkan Kunjungan <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
