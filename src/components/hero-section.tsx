"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import * as m from "framer-motion/m";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { JENJANG_LIST, getTahunAjaranAktif } from "@/lib/site-data";

const HERO_SLIDES = [
  {
    src: "/images/heros/hero1.jpg",
    alt: "Dewan guru dan tenaga pendidik Yayasan Al-Khoiriyah Bani Yusuf Al-Masum",
    caption: "Tenaga Pendidik Berdedikasi & Amanah",
  },
  {
    src: "/images/heros/hero8.jpg",
    alt: "Siswa Yayasan Al-Khoiriyah menyapa dengan salam santun Islami",
    caption: "Santun, Beradab & Berakhlak Mulia",
  },
  {
    src: "/images/heros/hero2.jpg",
    alt: "Siswa TK Al-Khoiriyah bersama ibu guru",
    caption: "Keceriaan Belajar di Taman Kanak-Kanak",
  },
  {
    src: "/images/heros/hero3.jpg",
    alt: "Siswa Madrasah Ibtidaiyah Al-Khoiriyah berseragam putih merah",
    caption: "Generasi Qur'ani Madrasah Ibtidaiyah",
  },
  {
    src: "/images/heros/hero4.jpg",
    alt: "Siswa Yayasan Al-Khoiriyah berseragam olahraga ungu dengan penuh semangat",
    caption: "Sehat, Aktif & Penuh Semangat",
  },
];

export default function HeroSection() {
  const tahunAjaran = getTahunAjaranAktif();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Beranda Yayasan Al-Khoiriyah"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden bg-primary-deep min-h-[600px] lg:min-h-[660px] flex flex-col justify-between"
    >
      {/* Full-bleed Background Slideshow */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                preload={idx === 0}
                className={`object-cover object-[50%_40%] ${
                  isActive && !shouldReduceMotion ? "animate-hero-kenburns" : ""
                }`}
              />
            </div>
          );
        })}

        {/* Deep emerald-gold gradient overlay for crisp text readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#042824]/92 via-[#063b36]/78 to-[#0b5a53]/48"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#042824]/88 via-transparent to-[#042824]/45"
        />
        {/* Delicate Islamic geometric star overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 islamic-pattern-light opacity-35"
        />
      </div>

      {/* Subtle gold top trim */}
      <div aria-hidden="true" className="relative z-10 h-px w-full gold-hairline opacity-70" />

      {/* Main Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <m.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              lang="ar"
              dir="rtl"
              className="font-arabic text-2xl sm:text-3xl text-gold-soft tracking-wide drop-shadow-sm"
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-accent/45 text-gold-soft text-xs sm:text-sm font-medium"
            >
              <Sparkles className="w-4 h-4 text-accent" />
              SPMB Tahun Ajaran {tahunAjaran} Resmi Dibuka
            </m.div>

            <m.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-responsive-h1 font-heading font-bold text-white tracking-tight text-balance drop-shadow-sm"
            >
              Mencetak Generasi{" "}
              <span className="text-gold-soft">Qur&apos;ani, Cerdas</span> &amp; Berakhlak Mulia
            </m.h1>

            <m.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl"
            >
              Yayasan Al-Khoiriyah Bani Yusuf Al-Masum menyelenggarakan pendidikan Islam
              terpadu dari TK, MI, hingga Pondok Pesantren dalam lingkungan yang hangat,
              beradab, dan modern.
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3.5 pt-2"
            >
              <Link
                href="/spmb/daftar"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-accent to-accent-bright text-[#1b2826] text-base font-bold rounded-full hover:brightness-105 transition-all hover:-translate-y-0.5 hover:shadow-xl shadow-accent/30 touch-target"
              >
                Daftar SPMB <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/pendidikan"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/12 backdrop-blur-md text-white border border-white/30 text-base font-semibold rounded-full hover:bg-white/20 transition-all hover:-translate-y-0.5 touch-target"
              >
                Jelajahi Unit Pendidikan
              </Link>
            </m.div>
          </div>

          <m.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="islamic-frame rounded-3xl bg-[#042824]/65 backdrop-blur-md shadow-2xl p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between px-1 pb-2 border-b border-accent/25">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-soft">
                  Unit Pendidikan Terpadu
                </p>
                <span className="text-[11px] font-medium text-white/80">
                  TK &bull; MI &bull; Ponpes
                </span>
              </div>
              {JENJANG_LIST.map((item) => (
                <Link
                  key={item.key}
                  href={`/pendidikan/${item.key}`}
                  className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-white/8 hover:bg-white/16 border border-white/12 hover:border-accent/45 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm ring-1 ring-accent/20">
                    <Image
                      src={item.logo}
                      alt={`Logo ${item.fullName}`}
                      width={38}
                      height={38}
                      className="w-9 h-9 object-contain"
                      loading="eager"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="font-heading font-bold text-white text-sm sm:text-base leading-tight truncate">
                        {item.fullName}
                      </h2>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent/25 border border-accent/40 text-gold-soft shrink-0">
                        {item.name}
                      </span>
                    </div>
                    <p className="text-white/80 text-xs leading-snug mt-0.5 line-clamp-1">
                      {item.fokus} &bull; {item.usia}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gold-soft/80 group-hover:text-gold-soft group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </m.div>
        </div>
      </div>

      {/* Bottom Slide Control Bar */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
          <p className="text-xs sm:text-sm text-gold-soft/95 font-medium tracking-wide">
            {currentSlide.caption}
          </p>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih foto latar">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Tampilkan foto ${idx + 1}: ${slide.caption}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      isActive
                        ? "w-7 bg-accent"
                        : "w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                );
              })}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Foto sebelumnya"
                className="w-8 h-8 rounded-full bg-white/12 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Foto berikutnya"
                className="w-8 h-8 rounded-full bg-white/12 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
