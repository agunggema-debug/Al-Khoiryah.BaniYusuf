"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { FAQ_LIST } from "@/lib/site-data";

const CATEGORIES = ["Semua", ...Array.from(new Set(FAQ_LIST.map((f) => f.category)))];

export default function FaqFilter() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQ_LIST[0]?.q ?? null);

  const filtered = FAQ_LIST.filter((faq) => {
    const matchesCategory = category === "Semua" || faq.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q === "" || faq.q.toLowerCase().includes(q) || faq.a.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-text-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pertanyaan (misal: biaya, dokumen, asrama)..."
            aria-label="Cari pertanyaan FAQ"
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-primary/20 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                category === c
                  ? "bg-primary text-white"
                  : "bg-primary/10 text-primary hover:bg-primary/20"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <p className="text-sm text-text-light py-4 text-center">
            Tidak ada pertanyaan yang cocok dengan pencarian Anda.
          </p>
        ) : (
          filtered.map((faq) => {
            const isOpen = openQuestion === faq.q;
            return (
              <div
                key={faq.q}
                className="rounded-xl border border-primary/10 bg-bg-warm/50 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenQuestion(isOpen ? null : faq.q)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-primary/5 transition-colors"
                >
                  <span className="font-heading font-semibold text-sm text-text-dark">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-primary shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-sm text-text-light leading-relaxed border-t border-primary/10">
                    <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary mb-2">
                      {faq.category}
                    </span>
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
