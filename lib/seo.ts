// Konstanta identitas situs, dipakai bersama oleh metadata, sitemap, dan JSON-LD.
export const SITE_URL = "https://ishamashi.com";
export const SITE_NAME = "Icho Ishamashi";
export const SITE_TITLE = "Icho Ishamashi - Senior Software Engineer";
export const SITE_DESCRIPTION =
  "Portfolio and catatan teknis Icho Ishamashi: arsitektur sistem, rekayasa perangkat lunak, dan tata kelola keamanan.";

// Profil penulis untuk schema.org. Dipakai sebagai entitas "Person" di JSON-LD
// supaya mesin pencari mengaitkan artikel dengan nama penulisnya.
export const AUTHOR = {
  name: "Icho Ishamashi",
  alternateName: "Icho",
  jobTitle: "Senior Software Engineer",
  url: SITE_URL,
  sameAs: [
    "https://github.com/ishamashi",
    "https://www.linkedin.com/in/ishamashi",
  ],
};

export function absoluteUrl(path: string) {
  if (!path) return SITE_URL;
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

// Ubah "2026-12-08" menjadi string ISO lengkap agar valid untuk schema.org.
export function toIsoDate(value: string) {
  if (!value) return new Date().toISOString();
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return new Date().toISOString();
  return parsed.toISOString();
}
