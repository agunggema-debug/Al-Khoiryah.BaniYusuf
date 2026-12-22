"use client";

import { useState } from "react";
import { X, ExternalLink } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-data";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.2-4.96-4.4-.15-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.65.5.24.58.82 2 .89 2.14.07.15.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.15.26.1 1.68.79 1.97.94.29.15.48.22.55.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

const ADMIN_CHANNELS = [
  {
    code: "TK",
    label: "Admin TK",
    desc: "Info pendaftaran & observasi TK",
    message: "Assalamu'alaikum Admin TK Al-Khoiriyah. Saya ingin menanyakan informasi pendaftaran SPMB TK.",
    badge: "bg-primary text-white",
  },
  {
    code: "MI",
    label: "Admin MI",
    desc: "Info kurikulum, tahfidz & biaya MI",
    message: "Assalamu'alaikum Admin MI Al-Khoiriyah. Saya ingin menanyakan informasi pendaftaran SPMB MI.",
    badge: "bg-accent text-white",
  },
  {
    code: "PP",
    label: "Admin Ponpes",
    desc: "Info asrama, diniyah & pendaftaran santri",
    message: "Assalamu'alaikum Admin Ponpes Al-Khoiriyah. Saya ingin menanyakan informasi pendaftaran santri baru.",
    badge: "bg-primary-alt text-white",
  },
];

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div role="dialog" aria-label="Konsultasi SPMB via WhatsApp" className="w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-primary/15 overflow-hidden">
          <div className="bg-primary-deep px-4 py-3.5 flex items-center justify-between border-b border-accent/40">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-gold-soft font-semibold font-heading text-sm leading-tight">WhatsApp SPMB</h3>
                <p className="text-white/80 text-xs">Pilih unit untuk mulai menghubungi admin</p>
              </div>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors" aria-label="Tutup panel WhatsApp">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-3 space-y-2">
            {ADMIN_CHANNELS.map((channel) => (
              <a
                key={channel.code}
                href={buildWhatsAppUrl(channel.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3 rounded-xl border border-primary/10 hover:border-[#25D366]/50 hover:bg-[#25D366]/5 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`w-9 h-9 rounded-full ${channel.badge} flex items-center justify-center text-xs font-bold shrink-0`}>{channel.code}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-text-dark truncate">{channel.label}</p>
                    <p className="text-xs text-text-light truncate">{channel.desc}</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-text-light group-hover:text-[#1DA851] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center justify-center gap-2.5 h-14 px-4 sm:px-5 bg-[#25D366] text-white rounded-full shadow-lg shadow-[#25D366]/35 hover:bg-[#1DA851] transition-all hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 touch-target"
        aria-label={isOpen ? "Tutup menu WhatsApp" : "Hubungi via WhatsApp"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <WhatsAppIcon className="w-6 h-6 shrink-0" />
            <span className="hidden sm:inline text-sm font-semibold">Tanya Admin</span>
          </>
        )}
      </button>
    </div>
  );
}
