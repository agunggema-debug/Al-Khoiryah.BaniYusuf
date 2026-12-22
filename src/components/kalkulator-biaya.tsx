"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, ArrowRight } from "lucide-react";
import { JENJANG_LIST, JENJANG_MAP, formatRupiah, type JenjangKey } from "@/lib/site-data";

export default function KalkulatorBiaya() {
  const [jenjang, setJenjang] = useState<JenjangKey>("tk");
  const [bulan, setBulan] = useState(12);
  const [sertakanAsrama, setSertakanAsrama] = useState(true);

  const data = JENJANG_MAP[jenjang];
  const sppTotal = data.sppPerBulan * bulan;
  const asramaTotal =
    jenjang === "ponpes" && sertakanAsrama ? data.biayaAsramaPerBulan * bulan : 0;
  const totalEstimasi = data.biayaPendaftaran + data.biayaMasuk + sppTotal + asramaTotal;

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-primary/10">
      <div className="flex items-start gap-3 mb-6">
        <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-xl text-primary">
            Kalkulator Estimasi Biaya
          </h3>
          <p className="text-sm text-text-light">
            Simulasi transparan biaya pendaftaran, uang pangkal, dan SPP sesuai jenjang.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mb-6">
        <div>
          <label
            htmlFor="calc-jenjang"
            className="block text-sm font-medium text-[#374151] mb-2"
          >
            Pilih Jenjang
          </label>
          <select
            id="calc-jenjang"
            value={jenjang}
            onChange={(e) => setJenjang(e.target.value as JenjangKey)}
            className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
          >
            {JENJANG_LIST.map((item) => (
              <option key={item.key} value={item.key}>
                {item.name} - {item.fullName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="calc-bulan"
            className="block text-sm font-medium text-[#374151] mb-2"
          >
            Durasi Estimasi SPP ({bulan} bulan)
          </label>
          <select
            id="calc-bulan"
            value={bulan}
            onChange={(e) => setBulan(Number(e.target.value))}
            className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-white focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
          >
            <option value={1}>1 Bulan</option>
            <option value={6}>6 Bulan (1 Semester)</option>
            <option value={12}>12 Bulan (1 Tahun Ajaran)</option>
          </select>
        </div>
      </div>

      {jenjang === "ponpes" && (
        <label className="flex items-center gap-3 p-3.5 rounded-xl bg-primary-alt/10 border border-primary-alt/20 mb-6 cursor-pointer text-sm text-text-dark">
          <input
            type="checkbox"
            checked={sertakanAsrama}
            onChange={(e) => setSertakanAsrama(e.target.checked)}
            className="w-4 h-4 accent-primary rounded"
          />
          <span>
            Sertakan biaya asrama &amp; makan santri (
            <strong>{formatRupiah(data.biayaAsramaPerBulan)}</strong> / bulan)
          </span>
        </label>
      )}

      <div className="space-y-3 text-sm bg-bg-warm rounded-xl p-5 border border-primary/10">
        <div className="flex justify-between gap-4 border-b border-primary/10 pb-2.5">
          <span className="text-text-light">Biaya Formulir Pendaftaran</span>
          <span className="font-medium text-text-dark">{formatRupiah(data.biayaPendaftaran)}</span>
        </div>
        <div className="flex justify-between gap-4 border-b border-primary/10 pb-2.5">
          <span className="text-text-light">Uang Pangkal / Biaya Masuk</span>
          <span className="font-medium text-text-dark">{formatRupiah(data.biayaMasuk)}</span>
        </div>
        <div className="flex justify-between gap-4 border-b border-primary/10 pb-2.5">
          <span className="text-text-light">
            SPP ({bulan} bln &times; {formatRupiah(data.sppPerBulan)})
          </span>
          <span className="font-medium text-text-dark">{formatRupiah(sppTotal)}</span>
        </div>
        {asramaTotal > 0 && (
          <div className="flex justify-between gap-4 border-b border-primary/10 pb-2.5">
            <span className="text-text-light">
              Asrama &amp; Makan ({bulan} bln &times; {formatRupiah(data.biayaAsramaPerBulan)})
            </span>
            <span className="font-medium text-text-dark">{formatRupiah(asramaTotal)}</span>
          </div>
        )}
        <div className="flex justify-between gap-4 pt-1 text-base">
          <span className="font-heading font-bold text-text-dark">Total Estimasi</span>
          <span className="font-heading font-bold text-primary">
            {formatRupiah(totalEstimasi)}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-text-light">
          * Nominal di atas merupakan estimasi awal dan dapat berubah sesuai kebijakan gelombang.
        </p>
        <Link
          href={`/spmb/daftar?jenjang=${jenjang}`}
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-hover transition-colors shrink-0"
        >
          Daftar {data.name} <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
