import { loadCollection } from "./collection";

/**
 * Halaman klien: satu klien bisa punya beberapa sistem, dan semuanya
 * diceritakan sebagai satu hubungan kerja — bukan halaman terpisah per sistem.
 */
export type ClientTier = "large" | "medium" | "archive";

export type ClientStat = {
  value: string;
  label: string;
};

export type ClientSystem = {
  name: string;
  replaces?: string;
  duration?: string;
  team?: string;
  // Paragraf penjelasan tiap sistem. Disimpan di frontmatter supaya urutan
  // sistem dan metadata-nya tidak bisa terpisah dari isinya.
  detail?: string;
  // Teknologi yang benar-benar dipakai. Diambil dari catatan proyek, bukan
  // ditebak dari kesan sistemnya.
  stack?: string[];
  // Alur kerja sistem, satu langkah per entri. Ditampilkan berurutan.
  flow?: string[];
  link?: string;
  linkLabel?: string;
  // public  = bisa dibuka siapa pun, tautannya dipasang
  // internal = sistem milik klien, sengaja tidak ditautkan
  evidence?: "public" | "internal";
};

export type ClientMetadata = {
  title: string;
  sector: string;
  location?: string;
  role: string;
  period?: string;
  tier: ClientTier;
  summary: string;
  confidential?: boolean;
  // Urutan tampil di beranda; hanya klien unggulan yang mengisi ini.
  featured?: number;
  // Tangkapan layar utama, path relatif dari /public.
  cover?: string;
  stats?: ClientStat[];
  systems: ClientSystem[];
  results?: string[];
  slug: string;
};

export type Client = {
  metadata: ClientMetadata;
  content: string;
};

const CLIENTS_DIR = "content/clients";

export const TIER_ORDER: ClientTier[] = ["large", "medium", "archive"];

export const TIER_LABEL: Record<ClientTier, string> = {
  large: "Klien besar",
  medium: "Klien menengah",
  archive: "Arsip",
};

export const TIER_DESCRIPTION: Record<ClientTier, string> = {
  large: "Sistem yang memegang operasional inti, dalam hubungan kerja yang panjang.",
  medium: "Sistem yang menyelesaikan satu masalah yang jelas.",
  archive: "Proyek lebih awal, ditulis apa adanya.",
};

export function getClients(): Client[] {
  return loadCollection<ClientMetadata>(CLIENTS_DIR);
}

export function getClient(slug: string): Client | undefined {
  return getClients().find((client) => client.metadata.slug === slug);
}

export function getClientsByTier(tier: ClientTier): Client[] {
  return getClients().filter((client) => client.metadata.tier === tier);
}
