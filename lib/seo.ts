// lib/seo.ts
export const SITE_URL = "https://www.ishamashi.com";
export const SITE_NAME = "Icho Ishamashi";
export const SITE_TITLE = "Icho Ishamashi — Entrepreneur & Systems Operator";
export const SITE_DESCRIPTION = "Entrepreneur and systems operator in Bali building and running ventures across operational tech, commercial infrastructure, and property development.";

export const AUTHOR = {
  name: "Icho Ishamashi",
  alternateName: "Icho",
  jobTitle: "Entrepreneur & Systems Operator",
  url: SITE_URL,
  image: `${SITE_URL}/images/icho-ishamashi.jpg`,
  sameAs: ["https://www.linkedin.com/in/ishamashi", "https://github.com/ishamashi"],
};

export function absoluteUrl(path: string) {
  if (!path) return SITE_URL;
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function toIsoDate(value: string) {
  if (!value) return new Date().toISOString();
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return new Date().toISOString();
  return parsed.toISOString();
}
