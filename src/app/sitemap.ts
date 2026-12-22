import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://yayasan-alkhoiriyah.sch.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/tentang-kami",
    "/pendidikan",
    "/pendidikan/tk",
    "/pendidikan/mi",
    "/pendidikan/ponpes",
    "/spmb",
    "/spmb/alur-dan-syarat",
    "/spmb/daftar",
    "/spmb/cek-status",
    "/fasilitas-dan-galeri",
    "/berita-dan-agenda",
    "/kontak",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === "" || route === "/berita-dan-agenda" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/spmb") ? 0.9 : 0.7,
  }));
}
