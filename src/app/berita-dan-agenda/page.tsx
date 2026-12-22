import type { Metadata } from "next";
import { Calendar, Clock, MapPin } from "lucide-react";
import IslamicDivider from "@/components/islamic-divider";
import BeritaFilter from "@/components/berita-filter";
import { AGENDA_LIST } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Berita & Agenda",
  description:
    "Informasi berita kegiatan, pengumuman SPMB, prestasi siswa, dan agenda terbaru Yayasan Al-Khoiriyah Bani Yusuf Al-Masum.",
};

export default function BeritaAgenda() {
  return (
    <div className="min-h-screen bg-bg-warm">
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-hover">
              Kabar Yayasan
            </span>
            <h1 className="text-responsive-h2 font-heading font-bold text-primary">
              Berita &amp; Agenda
            </h1>
            <IslamicDivider />
            <p className="text-base sm:text-lg text-[#374151] max-w-2xl mx-auto pt-1">
              Ikuti perkembangan kegiatan terbaru, prestasi siswa, dan jadwal penting di
              Yayasan Al-Khoiriyah.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-5">
              <h2 className="font-heading font-bold text-2xl text-primary">
                Berita Terkini
              </h2>
              <BeritaFilter />
            </div>

            <div className="space-y-5">
              <h2 className="font-heading font-bold text-2xl text-primary">
                Agenda Mendatang
              </h2>
              <div className="space-y-4">
                {AGENDA_LIST.map((item) => (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-primary/10 space-y-2.5"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-accent/15 flex items-center justify-center text-accent-hover shrink-0">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-primary/10 text-primary mb-1.5">
                          {item.unit}
                        </span>
                        <h3 className="font-heading font-bold text-base text-text-dark mb-1.5">
                          {item.title}
                        </h3>
                        <p className="flex items-center gap-1.5 text-xs text-text-light mb-1">
                          <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>
                            {item.date} &bull; {item.time}
                          </span>
                        </p>
                        <p className="flex items-center gap-1.5 text-xs text-text-light">
                          <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{item.location}</span>
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
