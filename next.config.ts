import type { NextConfig } from "next";

/**
 * URL lama /projects/:slug sudah digantikan halaman per-klien dan per-venture.
 * Semua dipetakan ke tujuan akhirnya supaya tautan lama tidak mati, dan status
 * yang dipakai 301 (bukan 308 bawaan `permanent: true`) agar sesuai permintaan.
 */
const legacyProjectRedirects: { source: string; destination: string }[] = [
  // ElKabron: empat sistem lama menyatu jadi satu halaman klien
  { source: "/projects/elkabron-booking-system", destination: "/clients/elkabron-bali" },
  { source: "/projects/elkabron-ticket-system", destination: "/clients/elkabron-bali" },
  { source: "/projects/elkabron-gro-system", destination: "/clients/elkabron-bali" },
  { source: "/projects/elkabron-digital-ecosystem", destination: "/clients/elkabron-bali" },

  // Prisma: ERP, rekrutmen, dan aset OOH
  { source: "/projects/custom-erp", destination: "/clients/prisma-advertising" },
  { source: "/projects/online-recruitment-system", destination: "/clients/prisma-advertising" },
  { source: "/projects/ooh-management-system", destination: "/clients/prisma-advertising" },

  // Cognitiv
  { source: "/projects/revenue-sharing-system", destination: "/clients/cognitiv-media" },
  { source: "/projects/admeasurement-ai", destination: "/ventures/admeasurement" },
  { source: "/projects/urbancounting", destination: "/ventures/urbancounting" },

  // Klien satu sistem
  { source: "/projects/airport-ground-handling-erp", destination: "/clients/ptn-pratita-titian-nusantara" },
  { source: "/projects/psa-pca-risk-system", destination: "/clients/lintas-arta" },
  { source: "/projects/x-fire-check-epson", destination: "/clients/epson-indonesia" },
  { source: "/projects/fansfirst-tickets", destination: "/clients/fansfirst" },
  { source: "/projects/goro-arena", destination: "/clients/goro-arena" },
  { source: "/projects/playy-world", destination: "/clients/playy-world" },
  { source: "/projects/hospital-information-system", destination: "/clients/rumah-sakit-swasta" },
  { source: "/projects/mcm-server-pulsa", destination: "/clients/mcm" },
  { source: "/projects/first-company-profile", destination: "/clients/first-company-profile" },

  // Ventures
  { source: "/projects/alchecode", destination: "/ventures/alchecode" },
  { source: "/projects/techne-indonesia", destination: "/ventures/techne-indonesia" },
  { source: "/projects/trade-of-gambit", destination: "/ventures/trade-of-gambit" },

  // Indeks lama
  { source: "/projects", destination: "/clients" },
];

const nextConfig: NextConfig = {
  // pdfkit memuat font bawaannya lewat path relatif terhadap paketnya sendiri.
  // Kalau di-bundle ke dalam route, path itu hilang dan pembuatan PDF gagal
  // dengan "Cannot find module './standard-fonts/Helvetica.cjs'". Membiarkannya
  // sebagai paket eksternal membuat folder paketnya ikut terbawa utuh.
  serverExternalPackages: ["pdfkit"],

  async redirects() {
    return legacyProjectRedirects.map((rule) => ({
      ...rule,
      statusCode: 301 as const,
    }));
  },
};

export default nextConfig;
