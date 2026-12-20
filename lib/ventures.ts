import { loadCollection } from "./collection";

/**
 * Ventures: hal yang dibangun dan dimiliki sendiri, bukan dikerjakan untuk klien.
 */
export type VentureStat = {
  value: string;
  label: string;
};

export type VentureMetadata = {
  title: string;
  category: string;
  role: string;
  founded: string;
  status: string;
  // Diambil apa adanya dari catatan proyek lama.
  stack?: string[];
  // Urutan tampil di beranda; hanya venture unggulan yang mengisi ini.
  featured?: number;
  // Label tampilan kalau bulan berdirinya diketahui; founded tetap dipakai
  // untuk pengurutan supaya tidak rusak oleh teks.
  foundedLabel?: string;
  // Alur kerja sistem, satu langkah per entri.
  flow?: string[];
  summary: string;
  stats?: VentureStat[];
  highlights?: string[];
  slug: string;
};

export type Venture = {
  metadata: VentureMetadata;
  content: string;
};

const VENTURES_DIR = "content/ventures";

export function getVentures(): Venture[] {
  return loadCollection<VentureMetadata>(VENTURES_DIR).sort(
    (a, b) => Number(b.metadata.founded) - Number(a.metadata.founded)
  );
}

export function getVenture(slug: string): Venture | undefined {
  return getVentures().find((venture) => venture.metadata.slug === slug);
}
