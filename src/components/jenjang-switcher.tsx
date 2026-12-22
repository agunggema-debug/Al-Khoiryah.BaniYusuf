"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowRight, CheckCircle2, Calendar, BookOpen, Users } from "lucide-react";
import { JENJANG_LIST, JENJANG_MAP, formatRupiah, type JenjangKey } from "@/lib/site-data";

export default function JenjangSwitcher() {
  const [selected, setSelected] = useState<JenjangKey>("tk");
  const active = JENJANG_MAP[selected];

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Pilih unit pendidikan"
        className="flex flex-wrap justify-center gap-3"
      >
        {JENJANG_LIST.map((item) => {
          const isSelected = item.key === selected;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelected(item.key)}
              className={`relative flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-semibold transition-all touch-target ${
                isSelected
                  ? "bg-gradient-to-r from-primary-deep to-primary text-white shadow-lg shadow-primary/25 border border-accent/45"
                  : "bg-white text-text-dark border border-primary/15 hover:border-accent/45"
              }`}
            >
              <Image
                src={item.logo}
                alt={`Logo ${item.name}`}
                width={24}
                height={24}
                className="w-6 h-6 object-contain bg-white rounded-md p-0.5"
              />
              <span>{item.fullName}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={active.key}
          role="tabpanel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-accent/25 jenjang-card"
        >
          <div className="grid lg:grid-cols-5 gap-8 items-center">
            <div className="lg:col-span-3 space-y-5">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center shrink-0 ${active.iconBgClass}`}>
                  <Image
                    src={active.logo}
                    alt={`Logo ${active.fullName}`}
                    width={48}
                    height={48}
                    className="w-11 h-11 object-contain"
                  />
                </div>
                <div>
                  <span className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full mb-1 ${active.badgeClass}`}>
                    {active.name}
                  </span>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-primary leading-tight">
                    {active.fullName}
                  </h3>
                </div>
              </div>

              <p className="text-text-light leading-relaxed">{active.desc}</p>

              <ul className="grid sm:grid-cols-2 gap-3">
                {active.keunggulan.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-text-dark">
                    <CheckCircle2 className="w-4 h-4 text-primary-alt mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/spmb/daftar?jenjang=${active.key}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-accent-bright text-[#1b2826] text-sm font-bold rounded-full hover:brightness-105 transition-all touch-target"
                >
                  Daftar {active.name} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/pendidikan/${active.key}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary text-sm font-semibold rounded-full hover:bg-primary/20 transition-colors touch-target"
                >
                  Profil Lengkap {active.name}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 gap-3.5">
              <div className="rounded-2xl bg-bg-warm p-4 border border-primary/10 flex items-start gap-3">
                <Users className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-text-light">Usia Masuk</p>
                  <p className="text-sm font-semibold text-text-dark">{active.usia}</p>
                </div>
              </div>
              <div className="rounded-2xl bg-bg-warm p-4 border border-primary/10 flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-text-light">Program Tahfidz</p>
                  <p className="text-sm font-semibold text-text-dark">{active.tahfidz}</p>
                </div>
              </div>
              <div className="rounded-2xl bg-bg-warm p-4 border border-primary/10 flex items-start gap-3">
                <Calendar className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-text-light">Biaya Formulir &amp; SPP</p>
                  <p className="text-sm font-semibold text-text-dark">
                    Daftar {formatRupiah(active.biayaPendaftaran)} &bull; SPP{" "}
                    {formatRupiah(active.sppPerBulan)}/bln
                  </p>
                </div>
              </div>
            </div>
          </div>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
