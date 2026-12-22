import Link from "next/link";
import {
  ArrowRight,
  Building2,
  BookOpen,
  Users,
  Bed,
  Compass,
  Utensils,
  Calendar,
  MapPin,
} from "lucide-react";
import HeroSection from "@/components/hero-section";
import StatCounter from "@/components/stat-counter";
import JenjangSwitcher from "@/components/jenjang-switcher";
import IslamicDivider from "@/components/islamic-divider";
import {
  STATS,
  SPMB_STEPS,
  FASILITAS_LIST,
  BERITA_LIST,
  AGENDA_LIST,
  getTahunAjaranAktif,
} from "@/lib/site-data";

const FASILITAS_ICONS = [
  <Building2 key="kelas" className="w-5 h-5" />,
  <BookOpen key="perpus" className="w-5 h-5" />,
  <Users key="lab" className="w-5 h-5" />,
  <Bed key="asrama" className="w-5 h-5" />,
  <Compass key="masjid" className="w-5 h-5" />,
  <Utensils key="kantin" className="w-5 h-5" />,
];

export default function Home() {
  const tahunAjaran = getTahunAjaranAktif();

  return (
    <div className="min-h-screen bg-bg-warm">
      <HeroSection />

      {/* Statistik & Capaian */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
              Dedikasi &amp; Amanah
            </span>
            <h2 className="text-responsive-h2 font-heading font-bold text-primary">
              Capaian Yayasan
            </h2>
            <IslamicDivider />
            <p className="text-base sm:text-lg text-text-light max-w-2xl mx-auto pt-1">
              Komitmen berkelanjutan dalam mencetak generasi berilmu, berakhlak karimah, dan berdaya saing.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="islamic-frame bg-white rounded-2xl p-6 sm:p-8 shadow-sm text-center islamic-card"
              >
                <div className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-1.5">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="h-px w-8 bg-accent/60 mx-auto mb-2.5" />
                <p className="text-xs sm:text-sm font-medium text-text-light">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Jenjang Switcher */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-bg-cream border-y border-accent/25">
        <div aria-hidden="true" className="absolute inset-0 islamic-pattern opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-10 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
              Pendidikan Berjenjang
            </span>
            <h2 className="text-responsive-h2 font-heading font-bold text-primary">
              Eksplorasi Unit Pendidikan
            </h2>
            <IslamicDivider />
            <p className="text-base sm:text-lg text-text-light max-w-2xl mx-auto pt-1">
              Pilih jenjang di bawah ini untuk melihat ringkasan program, tahfidz, dan biaya tanpa pindah halaman.
            </p>
          </div>
          <JenjangSwitcher />
        </div>
      </section>

      {/* Alur SPMB 4 Langkah */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
                SPMB Terpadu {tahunAjaran}
              </span>
              <h2 className="text-responsive-h2 font-heading font-bold text-primary">
                4 Langkah Mudah Pendaftaran
              </h2>
              <IslamicDivider align="left" />
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/spmb/cek-status"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-accent/40 text-primary text-sm font-semibold hover:bg-bg-cream transition-colors"
              >
                Cek Status
              </Link>
              <Link
                href="/spmb"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary-deep to-primary text-white text-sm font-semibold border border-accent/35 hover:shadow-md transition-all"
              >
                Portal SPMB <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute inset-x-12 top-6 h-0.5 bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
            <div className="relative grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              {SPMB_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-primary/12 text-center md:text-left islamic-card"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-deep to-primary text-gold-soft border border-accent/50 font-heading font-bold text-lg flex items-center justify-center mx-auto md:mx-0 mb-4 shadow-md shadow-primary/20">
                    {step.number}
                  </div>
                  <h3 className="font-heading font-bold text-base text-text-dark mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-light leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fasilitas Unggulan */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-accent/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
                Sarana &amp; Prasarana
              </span>
              <h2 className="text-responsive-h2 font-heading font-bold text-primary">
                Fasilitas Lingkungan Belajar
              </h2>
              <IslamicDivider align="left" />
              <p className="text-text-light max-w-xl pt-1">
                Sarana penunjang akademik, ibadah, dan asrama yang nyaman untuk mendukung tumbuh kembang siswa dan santri.
              </p>
            </div>
            <Link
              href="/fasilitas-dan-galeri"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent-hover transition-colors"
            >
              Lihat Fasilitas &amp; Galeri <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FASILITAS_LIST.map((item, idx) => (
              <div
                key={item.name}
                className="rounded-2xl p-6 bg-bg-warm border border-accent/20 flex items-start gap-4 islamic-card"
              >
                <div className="w-11 h-11 rounded-xl bg-primary-deep text-gold-soft flex items-center justify-center shrink-0 ring-1 ring-accent/35">
                  {FASILITAS_ICONS[idx % FASILITAS_ICONS.length]}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-text-dark mb-1">
                    {item.name}
                  </h3>
                  <p className="text-sm text-text-light leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Berita & Agenda Terbaru */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
                  Warta Yayasan
                </span>
                <h2 className="text-responsive-h2 font-heading font-bold text-primary">
                  Berita Terkini
                </h2>
              </div>
              <Link
                href="/berita-dan-agenda"
                className="text-sm font-semibold text-primary hover:text-accent-hover shrink-0"
              >
                Semua Berita &rarr;
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {BERITA_LIST.slice(0, 2).map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-accent/20 flex flex-col justify-between gap-3 islamic-card jenjang-card"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                        {item.category}
                      </span>
                      <span className="text-xs text-text-light">{item.date}</span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-text-dark mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-light leading-relaxed">{item.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
                Jadwal Penting
              </span>
              <h2 className="text-responsive-h2 font-heading font-bold text-primary">
                Agenda
              </h2>
            </div>
            <div className="space-y-3">
              {AGENDA_LIST.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-accent/20 space-y-1.5 islamic-card"
                >
                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-gold-soft text-primary-deep">
                    {item.unit}
                  </span>
                  <h3 className="font-heading font-bold text-sm text-text-dark">
                    {item.title}
                  </h3>
                  <p className="flex items-center gap-1.5 text-xs text-text-light">
                    <Calendar className="w-3.5 h-3.5 text-accent-hover shrink-0" />
                    {item.date} &bull; {item.time}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-text-light">
                    <MapPin className="w-3.5 h-3.5 text-accent-hover shrink-0" />
                    {item.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-primary-deep via-primary to-primary-deep rounded-3xl p-8 sm:p-14 text-center text-white islamic-accent islamic-frame shadow-xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <p lang="ar" dir="rtl" className="font-arabic text-2xl sm:text-3xl text-gold-soft">
              وَقُلْ رَبِّ زِدْنِي عِلْمًا
            </p>
            <p className="text-xs italic text-white/75 -mt-2">
              &ldquo;Dan katakanlah: Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan.&rdquo; (QS. Thaha: 114)
            </p>
            <IslamicDivider tone="dark" />
            <h2 className="text-2xl sm:text-3xl font-heading font-bold">
              Siap Bergabung Bersama Keluarga Besar Al-Khoiriyah?
            </h2>
            <p className="text-white/85 text-sm sm:text-base">
              Daftarkan putra-putri Anda untuk tahun ajaran {tahunAjaran} melalui portal SPMB online kami atau hitung estimasi biaya terlebih dahulu.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/spmb/daftar"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-accent to-accent-bright text-[#1b2826] font-bold rounded-full hover:brightness-105 transition-all touch-target"
              >
                Daftar SPMB Online <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/spmb"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/12 backdrop-blur-sm text-white border border-white/30 font-semibold rounded-full hover:bg-white/20 transition-colors touch-target"
              >
                Hitung Estimasi Biaya
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
