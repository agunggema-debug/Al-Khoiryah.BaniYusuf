"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { SITE_INFO } from "@/lib/site-data";

const NAV_LINKS = [
  { name: "Beranda", href: "/" },
  { name: "Tentang Kami", href: "/tentang-kami" },
  { name: "Pendidikan", href: "/pendidikan" },
  { name: "SPMB", href: "/spmb" },
  { name: "Fasilitas & Galeri", href: "/fasilitas-dan-galeri" },
  { name: "Berita & Agenda", href: "/berita-dan-agenda" },
  { name: "Kontak", href: "/kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-bg-warm/95 backdrop-blur-md shadow-sm"
          : "bg-bg-warm/95 backdrop-blur-sm"
      }`}
    >
      <nav aria-label="Navigasi utama" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            onClick={() => setIsOpen(false)}
          >
            <div className="p-0.5 rounded-xl ring-1 ring-accent/35 bg-white shadow-xs">
              <Image
                src="/images/logos/logo-yayasan.png"
                alt={`Logo ${SITE_INFO.nama}`}
                className="h-9 w-9 object-contain"
                width={36}
                height={36}
                loading="eager"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-heading font-bold text-base sm:text-lg text-primary tracking-tight">
                {SITE_INFO.namaPendek}
              </span>
              <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-accent-hover">
                Bani Yusuf Al-Masum
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-sm font-medium transition-colors py-1 ${
                    active ? "text-primary font-semibold" : "text-[#2c3a37] hover:text-primary"
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-accent via-accent-bright to-accent" />
                  )}
                </Link>
              );
            })}
            <Link
              href="/spmb/daftar"
              className="px-5 py-2.5 bg-gradient-to-r from-primary to-primary-hover text-white text-sm font-semibold rounded-full border border-accent/40 hover:shadow-lg shadow-primary/20 transition-all hover:-translate-y-[1px] active:translate-y-0"
            >
              Daftar SPMB
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-primary hover:bg-primary/10 transition-colors touch-target"
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>
      <div aria-hidden="true" className="h-px w-full gold-hairline opacity-70" />

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden bg-bg-warm border-b border-accent/25 shadow-xl"
        >
          <div className="w-full max-w-7xl mx-auto px-4 py-4 space-y-1.5">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center px-4 py-3 text-base font-medium rounded-xl transition-colors touch-target ${
                    active
                      ? "bg-primary/10 text-primary font-semibold border border-accent/25"
                      : "text-[#2c3a37] hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-3 pb-1">
              <Link
                href="/spmb/daftar"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full px-4 py-3 bg-gradient-to-r from-primary to-primary-hover text-white text-center font-semibold rounded-xl border border-accent/35 transition-colors touch-target"
              >
                Daftar SPMB Sekarang
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
