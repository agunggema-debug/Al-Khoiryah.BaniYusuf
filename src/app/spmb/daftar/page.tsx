import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SpmbDaftarForm from "@/components/spmb-daftar-form";
import { getTahunAjaranAktif } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Formulir Pendaftaran SPMB",
  description:
    "Formulir pendaftaran online multi-langkah untuk unit TK, MI, dan Pondok Pesantren Yayasan Al-Khoiriyah Bani Yusuf Al-Masum.",
};

export default function DaftarSPMB() {
  const tahunAjaran = getTahunAjaranAktif();

  return (
    <div className="min-h-screen bg-bg-warm">
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link
              href="/spmb"
              className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Portal SPMB
            </Link>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-primary mt-4 mb-2">
              Formulir Pendaftaran SPMB {tahunAjaran}
            </h1>
            <p className="text-text-light text-sm sm:text-base">
              Lengkapi data calon siswa/santri dan wali murid dengan benar untuk mendapatkan
              nomor pendaftaran resmi.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="bg-white rounded-3xl p-8 border border-primary/10 text-center text-sm text-text-light">
                Memuat formulir pendaftaran...
              </div>
            }
          >
            <SpmbDaftarForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
