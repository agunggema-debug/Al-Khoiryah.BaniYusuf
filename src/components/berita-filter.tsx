"use client";

import { useState } from "react";
import { FileText, Clock } from "lucide-react";
import { BERITA_LIST } from "@/lib/site-data";

const CATEGORIES = ["Semua", ...Array.from(new Set(BERITA_LIST.map((b) => b.category)))];

export default function BeritaFilter() {
  const [category, setCategory] = useState("Semua");

  const filtered =
    category === "Semua"
      ? BERITA_LIST
      : BERITA_LIST.filter((item) => item.category === category);

  return (
    <div className="space-y-6">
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

      <div className="space-y-4">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl p-6 shadow-sm border border-primary/10 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 flex items-center justify-center text-primary shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                    {item.category}
                  </span>
                  <span className="text-xs text-text-light">{item.date}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-text-light">
                    &bull; <Clock className="w-3 h-3" /> {item.readTime}
                  </span>
                </div>
                <h4 className="font-heading font-bold text-lg mb-2 text-text-dark leading-snug">
                  {item.title}
                </h4>
                <p className="text-sm text-text-light leading-relaxed">{item.excerpt}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
