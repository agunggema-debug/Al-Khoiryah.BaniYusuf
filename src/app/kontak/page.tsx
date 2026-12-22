import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import IslamicDivider from "@/components/islamic-divider";
import FaqFilter from "@/components/faq-filter";
import { SITE_INFO, buildWhatsAppUrl } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Kontak & FAQ",
  description:
    "Hubungi admin TK, MI, atau Pondok Pesantren Yayasan Al-Khoiriyah Bani Yusuf Al-Masum, lihat lokasi, dan cari jawaban di FAQ.",
};

const contactInfo = [
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Alamat",
    value: SITE_INFO.alamat,
    color: "bg-primary-alt/15 text-primary",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: "Telepon / WhatsApp",
    value: SITE_INFO.telepon,
    color: "bg-primary/10 text-primary",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    title: "Email",
    value: SITE_INFO.email,
    color: "bg-accent/15 text-accent-hover",
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Jam Operasional",
    value: SITE_INFO.jamOperasional,
    color: "bg-primary-alt/15 text-primary",
  },
];

const WA_ADMINS = [
  {
    label: "Admin TK",
    code: "TK",
    msg: "Assalamu'alaikum Admin TK Al-Khoiriyah. Saya ingin bertanya tentang pendaftaran.",
  },
  {
    label: "Admin MI",
    code: "MI",
    msg: "Assalamu'alaikum Admin MI Al-Khoiriyah. Saya ingin bertanya tentang pendaftaran.",
  },
  {
    label: "Admin Ponpes",
    code: "PP",
    msg: "Assalamu'alaikum Admin Ponpes Al-Khoiriyah. Saya ingin bertanya tentang pendaftaran.",
  },
];

export default function Kontak() {
  return (
    <div className="min-h-screen bg-bg-warm">
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
                  Layanan Informasi
                </span>
                <h1 className="text-responsive-h2 font-heading font-bold text-primary">
                  Hubungi Kami
                </h1>
                <IslamicDivider align="left" />
                <p className="text-base sm:text-lg text-text-light pt-1">
                  Siap membantu Anda dengan pertanyaan seputar kurikulum, biaya, asrama, dan
                  pendaftaran SPMB di Yayasan Al-Khoiriyah.
                </p>
              </div>

              <div className="space-y-5">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-text-dark">{item.title}</h2>
                      <p className="text-sm text-text-light">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-primary rounded-2xl p-6 sm:p-7 text-white islamic-accent">
                <div className="relative z-10">
                  <h2 className="font-heading font-bold text-lg mb-4">
                    Kirim Pesan via WhatsApp
                  </h2>
                  <div className="space-y-3">
                    {WA_ADMINS.map((admin) => (
                      <a
                        key={admin.code}
                        href={buildWhatsAppUrl(admin.msg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-4 py-3 bg-white/10 rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
                      >
                        <span className="text-sm font-medium">{admin.label}</span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full">
                          {admin.code} <ExternalLink className="w-3 h-3" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-primary/10">
                <h2 className="font-heading font-bold text-xl text-primary mb-5">
                  Pertanyaan Umum (FAQ)
                </h2>
                <FaqFilter />
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-primary/10">
                <h2 className="font-heading font-bold text-xl text-primary mb-4">
                  Lokasi Kampus Yayasan
                </h2>
                <div className="w-full min-h-[200px] bg-gradient-to-br from-primary/10 via-primary-alt/10 to-accent/10 rounded-xl flex flex-col items-center justify-center gap-3 p-6 text-center border-2 border-dashed border-primary/25">
                  <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-text-dark">{SITE_INFO.nama}</p>
                    <p className="text-sm text-text-light mt-1">{SITE_INFO.alamat}</p>
                  </div>
                  <a
                    href={SITE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-primary text-white text-xs font-semibold rounded-full hover:bg-primary-hover transition-colors"
                  >
                    Buka di Google Maps <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
