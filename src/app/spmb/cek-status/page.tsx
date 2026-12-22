import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SpmbStatusChecker from "@/components/spmb-status-checker";

export const metadata: Metadata = {
  title: "Cek Status Pendaftaran SPMB",
  description:
    "Pantau status verifikasi berkas, pembayaran, jadwal observasi, dan pengumuman kelulusan SPMB secara real-time.",
};

export default function CekStatus() {
  return (
    <div className="min-h-screen bg-bg-warm">
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <Link
              href="/spmb"
              className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Portal SPMB
            </Link>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-primary mt-4 mb-2">
              Cek Status Pendaftaran
            </h1>
            <p className="text-text-light text-sm sm:text-base">
              Masukkan nomor pendaftaran Anda untuk memantau status verifikasi berkas dan
              jadwal observasi secara real-time.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="bg-white rounded-3xl p-8 border border-primary/10 text-center text-sm text-text-light">
                Memuat halaman cek status...
              </div>
            }
          >
            <SpmbStatusChecker />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
