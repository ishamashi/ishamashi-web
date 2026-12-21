import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { getPapers } from "@/lib/papers";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Papers",
  description:
    "Dokumen teknis yang lebih panjang daripada artikel: satu pertanyaan, batasannya dinyatakan, dan kegagalannya ikut dilaporkan.",
  alternates: { canonical: absoluteUrl("/papers") },
};

const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

// Tanggal dibaca dari string YYYY-MM-DD, bukan lewat new Date(), supaya tidak
// bergeser sehari di zona waktu negatif.
function formatDateID(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value ?? "");
  if (!match) return value;
  const [, year, month, day] = match;
  const index = Number(month) - 1;
  if (index < 0 || index > 11) return value;
  return `${Number(day)} ${MONTHS_ID[index]} ${year}`;
}

export default function PapersPage() {
  const papers = getPapers();

  return (
    <section className="container mx-auto max-w-6xl py-24 px-4">
      <header className="mb-16">
        <h1 className="text-5xl font-bold tracking-tight mb-6">Papers</h1>
        <p className="max-w-2xl text-xl text-zinc-500 leading-relaxed">
          Dokumen teknis, bukan catatan. Satu pertanyaan, batasannya dinyatakan di depan, dan
          bagian yang gagal ikut ditulis.
        </p>
      </header>

      <ol className="space-y-0">
        {papers.map((paper, index) => (
          <li key={paper.metadata.slug} className="border-t border-zinc-200 dark:border-zinc-800">
            <div className="py-8">
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <span className="text-xs tabular-nums text-zinc-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  {paper.metadata.status}
                </span>
              </div>

              <h2 className="text-xl font-semibold tracking-tight leading-snug">
                <Link
                  href={`/papers/${paper.metadata.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {paper.metadata.title}
                </Link>
              </h2>

              <p className="mt-1 text-sm text-zinc-500">{paper.metadata.subtitle}</p>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500">{paper.metadata.summary}</p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-zinc-400">
                  {paper.metadata.category} · {formatDateID(paper.metadata.publishedAt)}
                </p>

                <a
                  href={`/papers/${paper.metadata.slug}/pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-black dark:hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5" />
                  PDF
                </a>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {papers.length === 0 && (
        <p className="border-t border-zinc-200 dark:border-zinc-800 pt-8 text-zinc-500">
          Belum ada paper.
        </p>
      )}

      <footer className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
        >
          Catatan yang lebih pendek ada di Writing
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </footer>
    </section>
  );
}
