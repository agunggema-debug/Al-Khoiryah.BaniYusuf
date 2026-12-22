"use client";

import { useState } from "react";
import { Camera, X } from "lucide-react";
import { GALERI_ITEMS } from "@/lib/site-data";

const CATEGORIES = ["Semua", "TK", "MI", "Ponpes"];

export default function GaleriClient() {
  const [category, setCategory] = useState("Semua");
  const [previewId, setPreviewId] = useState<string | null>(null);

  const filtered =
    category === "Semua"
      ? GALERI_ITEMS
      : GALERI_ITEMS.filter((item) => item.category === category);

  const previewItem = GALERI_ITEMS.find((item) => item.id === previewId) ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-heading font-bold text-2xl text-primary">Galeri Kegiatan</h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-primary text-white"
                  : "bg-primary/10 text-primary hover:bg-primary/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPreviewId(item.id)}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden text-left group border border-primary/10 shadow-sm hover:shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
            <div className="relative z-10 h-full flex flex-col justify-between p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/85 text-primary">
                  {item.category}
                </span>
                <span className="w-9 h-9 rounded-full bg-white/75 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Camera className="w-4 h-4" />
                </span>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3.5 border border-white">
                <h4 className="font-heading font-bold text-sm text-text-dark leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-text-light mt-1 line-clamp-2">{item.desc}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          onClick={() => setPreviewId(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className={`relative h-56 bg-gradient-to-br ${previewItem.gradient} flex items-center justify-center`}>
              <Camera className="w-14 h-14 text-primary/40" />
              <button
                type="button"
                onClick={() => setPreviewId(null)}
                aria-label="Tutup pratinjau galeri"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white text-text-dark flex items-center justify-center shadow hover:bg-bg-warm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-2">
              <span className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                Unit {previewItem.category}
              </span>
              <h4 className="font-heading font-bold text-xl text-text-dark">
                {previewItem.title}
              </h4>
              <p className="text-sm text-text-light leading-relaxed">{previewItem.desc}</p>
              <p className="text-xs text-text-light pt-2">
                Dokumentasi foto resmi dapat diperbarui melalui integrasi Cloudinary/CMS pada tahap produksi.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
