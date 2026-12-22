import Link from "next/link";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE_INFO } from "@/lib/site-data";

const footerLinks = {
  pendidikan: [
    { name: "Taman Kanak-Kanak (TK)", href: "/pendidikan/tk" },
    { name: "Madrasah Ibtidaiyah (MI)", href: "/pendidikan/mi" },
    { name: "Pondok Pesantren (Ponpes)", href: "/pendidikan/ponpes" },
  ],
  info: [
    { name: "Tentang Kami", href: "/tentang-kami" },
    { name: "Fasilitas & Galeri", href: "/fasilitas-dan-galeri" },
    { name: "Berita & Agenda", href: "/berita-dan-agenda" },
    { name: "Alur & Syarat SPMB", href: "/spmb/alur-dan-syarat" },
    { name: "Cek Status Pendaftaran", href: "/spmb/cek-status" },
    { name: "Kontak & FAQ", href: "/kontak" },
  ],
};

export default async function Footer() {
  "use cache";
  cacheLife("max");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-deep text-white pt-14 pb-8 islamic-accent">
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-0.5 gold-hairline" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="bg-white rounded-xl p-1 shrink-0 ring-1 ring-accent/40">
                <Image
                  src="/images/logos/logo-yayasan.png"
                  alt={`Logo ${SITE_INFO.nama}`}
                  className="h-8 w-8 object-contain"
                  width={32}
                  height={32}
                />
              </div>
              <div className="leading-tight">
                <span className="block font-heading font-bold text-lg text-white">
                  {SITE_INFO.namaPendek}
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-widest text-gold-soft/80">
                  Bani Yusuf Al-Masum
                </span>
              </div>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed max-w-xs mb-4">
              {SITE_INFO.tagline}
            </p>
            <p lang="ar" dir="rtl" className="font-arabic text-lg text-gold-soft/90">
              خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ
            </p>
            <p className="text-[11px] text-white/60 italic">
              &ldquo;Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia.&rdquo;
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-base mb-5 text-gold-soft">
              Unit Pendidikan
            </h3>
            <ul className="space-y-3">
              {footerLinks.pendidikan.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 hover:text-gold-soft transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-base mb-5 text-gold-soft">
              Informasi
            </h3>
            <ul className="space-y-3">
              {footerLinks.info.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 hover:text-gold-soft transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-base mb-5 text-gold-soft">
              Kontak Kami
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3 text-sm text-white/80">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                <p className="leading-relaxed max-w-xs">{SITE_INFO.alamat}</p>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/80">
                <Phone className="w-4 h-4 shrink-0 text-accent" />
                <p>{SITE_INFO.telepon}</p>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/80">
                <Mail className="w-4 h-4 shrink-0 text-accent" />
                <p>{SITE_INFO.email}</p>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/80">
                <Clock className="w-4 h-4 shrink-0 text-accent" />
                <p>{SITE_INFO.jamOperasional}</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px w-full gold-hairline opacity-35 mb-6" />
        <p className="text-xs sm:text-sm text-white/70 text-center">
          &copy; {year} {SITE_INFO.nama}. Hak Cipta Dilindungi.
        </p>
      </div>
    </footer>
  );
}
