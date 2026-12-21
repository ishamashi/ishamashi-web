import { loadCollection } from "./collection";

/**
 * Papers: dokumen teknis yang lebih panjang dan terstruktur daripada artikel
 * blog. Bedanya bukan panjang, tapi sifatnya — paper mengikat diri pada satu
 * pertanyaan, menyatakan batasannya, dan melaporkan apa yang gagal.
 */
export type PaperStat = {
  value: string;
  label: string;
};

export type PaperMetadata = {
  title: string;
  subtitle: string;
  summary: string;
  publishedAt: string;
  category: string;
  // "Terbit" untuk yang sudah selesai, "Draf" untuk yang masih terbuka.
  status: string;
  abstract: string;
  keywords?: string[];
  stats?: PaperStat[];
  slug: string;
};

export type Paper = {
  metadata: PaperMetadata;
  content: string;
};

const PAPERS_DIR = "content/papers";

export function getPapers(): Paper[] {
  // Terbaru lebih dulu.
  return loadCollection<PaperMetadata>(PAPERS_DIR).sort(
    (a, b) => new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime()
  );
}

export function getPaper(slug: string): Paper | undefined {
  return getPapers().find((paper) => paper.metadata.slug === slug);
}
