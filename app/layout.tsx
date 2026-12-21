import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { AUTHOR, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Isi paper memakai serif supaya terbaca sebagai dokumen, bukan artikel blog.
// Judul bagian tetap sans supaya masih satu keluarga dengan sisa situs.
//
// Font-nya di-host sendiri, bukan diambil lewat next/font/google: Newsreader
// punya dua sumbu (opsz dan wght), dan loader Turbopack di Vercel gagal
// me-resolve modul font-nya ("queries have exactly one entry"), sehingga build
// sesekali mati. Berkas statis tidak punya masalah itu.
const newsreader = localFont({
  src: "./fonts/newsreader-latin-var.woff2",
  variable: "--font-newsreader",
  weight: "200 800",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

// Bagian metadata di app/layout.tsx (tanpa images di openGraph & twitter)
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  keywords: ["Icho Ishamashi", "Entrepreneur Bali", "Business Operator", "Systems Architecture", "Property Development Bali", "Commercial Infrastructure"],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
  // Token verifikasi Bing Webmaster Tools. Dipilih lewat meta tag, bukan file
  // XML di public/, supaya tokennya ikut terversi dan tidak terhapus sebagai
  // file asing. Token ini bukan rahasia - tugasnya justru membuktikan bahwa
  // domain ini memang milik pemilik akun Bing.
  verification: {
    other: {
      "msvalidate.01": "B8A599F212E9E8DC96F32373483DBE03",
    },
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: AUTHOR.name,
  alternateName: AUTHOR.alternateName,
  jobTitle: AUTHOR.jobTitle,
  description: SITE_DESCRIPTION,
  url: AUTHOR.url,
  image: AUTHOR.image,
  homeLocation: {
    "@type": "Place",
    name: "Bali, Indonesia",
  },
  sameAs: AUTHOR.sameAs,
  knowsAbout: ["Business Operations", "Systems Architecture", "Financial Management", "Property Development", "Commercial Infrastructure", "Software Engineering"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: ["en", "id"],
  publisher: { "@id": `${SITE_URL}/#person` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${newsreader.variable} antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]),
          }}
        />
      </head>
      <body className={`${inter.className} bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 min-h-screen flex flex-col overflow-x-hidden`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
