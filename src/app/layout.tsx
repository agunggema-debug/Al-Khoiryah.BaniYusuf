import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Nunito, Amiri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FloatingWhatsApp from "@/components/floating-whatsapp";
import MotionProvider from "@/components/motion-provider";
import { SITE_INFO } from "@/lib/site-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});
const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${SITE_INFO.nama}`,
    default: `${SITE_INFO.nama} | Pendidikan Islam TK, MI & Ponpes`,
  },
  description: "Website resmi dan portal SPMB Yayasan Al-Khoiriyah Bani Yusuf Al-Masum - TK, MI, dan Pondok Pesantren terpercaya.",
  keywords: ["yayasan al-khoiriyah", "TK Islam", "MI", "Madrasah Ibtidaiyah", "Pondok Pesantren", "SPMB", "PPDB", "pendidikan islam", "bani yusuf al masum"],
  authors: [{ name: SITE_INFO.nama }],
  openGraph: {
    title: SITE_INFO.nama,
    description: "Website resmi dan portal SPMB Yayasan Al-Khoiriyah Bani Yusuf Al-Masum - TK, MI, MDTA dan Ponpes.",
    type: "website",
    locale: "id_ID",
    siteName: SITE_INFO.nama,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F766E",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE_INFO.nama,
  description: SITE_INFO.tagline,
  email: SITE_INFO.email,
  telephone: SITE_INFO.telepon,
  foundingDate: String(SITE_INFO.tahunBerdiri),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Selacau No.24, Kp. Sinarmukti RT.03, RW.04 Ds. Salacau Kec. Batujajar Kab. Bandung Barat",
    addressLocality: "Kec. Selacau",
    addressRegion: "Kabupaten Bandung Barat",
    addressCountry: "ID",
  },
  department: [
    {
      "@type": "School",
      name: "TK Al-Khoiriyah",
      description: "Taman Kanak-Kanak berbasis karakter Islami.",
    },
    {
      "@type": "School",
      name: "MI Al-Khoiriyah",
      description: "Madrasah Ibtidaiyah dengan penguatan akademik dan tahfidz.",
    },
    {
      "@type": "School",
      name: "Pondok Pesantren Al-Khoiriyah Bani Yusuf Al-Masum",
      description: "Pondok Pesantren dengan kurikulum diniyah, kitab kuning, dan tahfidz.",
    },
  ],
};

export default function RootLayout({ children }: Readonly<LayoutProps<"/">>) {
  return (
    <html lang="id" className={`${inter.variable} ${plusJakartaSans.variable} ${nunito.variable} ${amiri.variable} h-full antialiased scroll-smooth`} data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col bg-bg-warm text-text-dark">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>
          <Navbar />
          <main className="flex-1 pt-16 lg:pt-20">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
