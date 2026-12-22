import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Users, Building, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import IslamicDivider from "@/components/islamic-divider";
import { SITE_INFO, PIMPINAN } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: `Profil, visi misi, sejarah, dan pimpinan ${SITE_INFO.nama}.`,
};

export default function TentangKami() {
  return (
    <div className="min-h-screen bg-bg-warm">
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
              Profil Yayasan
            </span>
            <h1 className="text-responsive-h2 font-heading font-bold text-primary">
              Tentang Kami
            </h1>
            <IslamicDivider />
            <p className="text-base sm:text-lg text-[#374151] max-w-3xl mx-auto leading-relaxed pt-1">
              {SITE_INFO.nama} adalah lembaga pendidikan Islam yang berkomitmen melahirkan
              generasi yang berakhlak karimah, berilmu luas, mandiri, dan bermanfaat bagi umat.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-14">
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-bold text-xl text-primary mb-2">Visi</h2>
              <p className="text-sm text-text-light leading-relaxed">
                Menjadi lembaga pendidikan Islam terpadu yang unggul dalam prestasi akademik,
                hafalan Al-Qur&apos;an, dan pembinaan akhlak mulia.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10">
              <div className="w-12 h-12 bg-accent/15 rounded-xl flex items-center justify-center text-accent-hover mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-bold text-xl text-primary mb-2">Misi</h2>
              <ul className="space-y-2 text-sm text-text-light leading-relaxed list-disc pl-4">
                <li>Menyelenggarakan pendidikan TK, MI, dan Ponpes yang berkesinambungan.</li>
                <li>Mengintegrasikan kurikulum nasional dengan nilai kepesantrenan dan tahfidz.</li>
                <li>Membangun lingkungan belajar yang aman, hangat, dan ramah anak.</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-primary/10">
              <div className="w-12 h-12 bg-primary-alt/15 rounded-xl flex items-center justify-center text-primary-alt mb-4">
                <Building className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-bold text-xl text-primary mb-2">Sejarah</h2>
              <p className="text-sm text-text-light leading-relaxed">
                Berdiri sejak tahun {SITE_INFO.tahunBerdiri} sebagai wujud ikhtiar keluarga besar
                Bani Yusuf Al-Masum dalam menghadirkan pendidikan Islam berkualitas yang
                terjangkau bagi masyarakat.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-primary/10">
              <h2 className="font-heading font-bold text-xl mb-6 text-primary">
                Pimpinan Yayasan &amp; Unit
              </h2>
              <div className="space-y-5">
                {PIMPINAN.map((person) => (
                  <div key={person.nama} className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-heading font-bold text-base shrink-0 ${person.color}`}
                    >
                      {person.initials}
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-text-dark">{person.nama}</h3>
                      <p className="text-sm text-text-light">{person.jabatan}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary rounded-2xl p-8 text-white islamic-accent">
              <div className="relative z-10 space-y-6">
                <h2 className="font-heading font-bold text-xl">Kontak Resmi Yayasan</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div>
                      <p className="font-semibold">Alamat Kampus</p>
                      <p className="text-sm text-white/80">{SITE_INFO.alamat}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-accent shrink-0" />
                    <div>
                      <p className="font-semibold">{SITE_INFO.telepon}</p>
                      <p className="text-sm text-white/80">{SITE_INFO.jamOperasional}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-accent shrink-0" />
                    <div>
                      <p className="font-semibold">{SITE_INFO.email}</p>
                      <p className="text-sm text-white/80">Email resmi yayasan</p>
                    </div>
                  </div>
                </div>
                <div className="pt-2">
                  <Link
                    href="/spmb/daftar"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white text-sm font-semibold rounded-full hover:bg-accent-hover transition-colors"
                  >
                    Daftar SPMB <ArrowRight className="w-4 h-4" />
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
