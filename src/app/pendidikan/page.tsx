import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import IslamicDivider from "@/components/islamic-divider";
import { JENJANG_LIST } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Unit Pendidikan",
  description:
    "Pilihan jenjang pendidikan terpadu: Taman Kanak-Kanak (TK), Madrasah Ibtidaiyah (MI), dan Pondok Pesantren (Ponpes).",
};

export default function Pendidikan() {
  return (
    <div className="min-h-screen bg-bg-warm">
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
              Jenjang Terpadu
            </span>
            <h1 className="text-responsive-h2 font-heading font-bold text-primary">
              Unit Pendidikan
            </h1>
            <IslamicDivider />
            <p className="text-base sm:text-lg text-[#374151] max-w-2xl mx-auto pt-1">
              Kami menyelenggarakan pendidikan dari Taman Kanak-Kanak hingga Pondok Pesantren
              dengan kurikulum yang seimbang antara akademik umum dan pembinaan agama.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {JENJANG_LIST.map((item) => (
              <div
                key={item.key}
                className="flex flex-col bg-white rounded-2xl p-6 shadow-sm border border-primary/10 islamic-card jenjang-card"
              >
                <div
                  className={`w-16 h-16 rounded-2xl border flex items-center justify-center mb-5 ${item.iconBgClass}`}
                >
                  <Image
                    src={item.logo}
                    alt={`Logo ${item.fullName}`}
                    width={44}
                    height={44}
                    className="w-11 h-11 object-contain"
                  />
                </div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h2 className="font-heading font-bold text-xl text-primary leading-tight">
                    {item.fullName}
                  </h2>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${item.badgeClass}`}>
                    {item.name}
                  </span>
                </div>
                <p className="text-sm text-text-light leading-relaxed mb-4">{item.desc}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {item.keunggulan.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs text-text-dark">
                      <CheckCircle2 className="w-4 h-4 text-primary-alt mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="space-y-2.5 pt-2">
                  <Link
                    href={`/pendidikan/${item.key}`}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-hover transition-colors touch-target"
                  >
                    Lihat Profil {item.name} <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/spmb/daftar?jenjang=${item.key}`}
                    className="flex items-center justify-center w-full px-4 py-2.5 border border-primary/20 text-primary text-xs font-semibold rounded-xl hover:bg-primary/5 transition-colors"
                  >
                    Daftar Unit {item.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
