/**
 * Daftar isi dan penanda bagian untuk halaman paper.
 *
 * Judul bagian di paper dipakai dua kali: sebagai kerangka di samping halaman
 * dan sebagai penanda (#id) supaya bisa ditautkan. Kalau aturan pembentukan id
 * ditulis dua kali, keduanya akan menyimpang cepat atau lambat. Karena itu
 * fungsi di file ini yang menjadi satu-satunya sumber.
 */

export type OutlineEntry = {
  level: 2 | 3;
  text: string;
  id: string;
  number: string;
};

/**
 * Penomoran bagian: "1", "2", lalu subbagian "2.1", "2.2". Dipakai daftar isi
 * di halaman dan juga PDF, supaya nomor yang terlihat di keduanya sama.
 */
export function createSectionCounter() {
  let section = 0;
  let sub = 0;

  return (level: 2 | 3): string => {
    if (level === 2) {
      section += 1;
      sub = 0;
      return String(section);
    }
    sub += 1;
    return `${section}.${sub}`;
  };
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/**
 * Mengambil judul ## dan ### dari isi markdown, mengabaikan yang berada di
 * dalam blok kode (```). Diagram ASCII di dalam blok kode tidak boleh ikut
 * terbaca sebagai judul.
 */
export function extractOutline(markdown: string): OutlineEntry[] {
  const outline: OutlineEntry[] = [];
  const nextNumber = createSectionCounter();
  let inFence = false;

  for (const line of markdown.split("\n")) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;

    const level = match[1].length === 2 ? 2 : 3;
    const text = match[2].replace(/[*_`]/g, "").trim();
    outline.push({
      level,
      text,
      id: slugifyHeading(text),
      number: nextNumber(level),
    });
  }

  return outline;
}

/** Perkiraan waktu baca, dibulatkan ke bawah tapi tidak pernah di bawah 1. */
export function readingTimeMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
