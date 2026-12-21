import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { SensorArchitecture } from "@/components/paper/sensor-architecture";
import { TimelineFigure } from "@/components/paper/timeline-figure";
import { getPaper, getPapers } from "@/lib/papers";
import { extractOutline, readingTimeMinutes } from "@/lib/paper-outline";
import { rehypeHeadingIds } from "@/lib/rehype-heading-ids";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";

type PaperParams = { params: Promise<{ slug: string }> };

const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

function formatDateID(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value ?? "");
  if (!match) return value;
  const [, year, month, day] = match;
  const index = Number(month) - 1;
  if (index < 0 || index > 11) return value;
  return `${Number(day)} ${MONTHS_ID[index]} ${year}`;
}

export async function generateMetadata({ params }: PaperParams): Promise<Metadata> {
  const { slug } = await params;
  const paper = getPaper(slug);

  if (!paper) {
    return { title: "Paper tidak ditemukan" };
  }

  const url = absoluteUrl(`/papers/${slug}`);

  return {
    title: paper.metadata.title,
    description: paper.metadata.summary,
    authors: [{ name: SITE_NAME }],
    keywords: paper.metadata.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: paper.metadata.title,
      description: paper.metadata.summary,
      siteName: SITE_NAME,
      publishedTime: paper.metadata.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: paper.metadata.title,
      description: paper.metadata.summary,
    },
  };
}

export function generateStaticParams() {
  return getPapers().map((paper) => ({ slug: paper.metadata.slug }));
}

export default async function PaperPage({ params }: PaperParams) {
  const { slug } = await params;
  const paper = getPaper(slug);

  if (!paper) {
    notFound();
  }

  const { metadata, content } = paper;
  const pageUrl = absoluteUrl(`/papers/${slug}`);
  const outline = extractOutline(content);
  const minutes = readingTimeMinutes(content);
  const pdfUrl = `/papers/${slug}/pdf`;

  const all = getPapers();
  const position = all.findIndex((item) => item.metadata.slug === slug);
  const previous = position > 0 ? all[position - 1] : null;
  const next = position >= 0 && position < all.length - 1 ? all[position + 1] : null;

  const citation = `Ishamashi, I. (${metadata.publishedAt.slice(0, 4)}). ${metadata.title}. ishamashi.com. ${pageUrl}`;

  return (
    <section className="container mx-auto max-w-6xl px-4 py-20">
      <div className="mx-auto w-full max-w-[56.5rem]">
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-500">
            <li>
              <Link href="/" className="transition-colors hover:text-black dark:hover:text-white">
                Beranda
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/papers" className="transition-colors hover:text-black dark:hover:text-white">
                Papers
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-zinc-700 dark:text-zinc-300">
              {metadata.title}
            </li>
          </ol>
        </nav>

        <header className="mb-14 max-w-4xl">
          <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.18em] text-zinc-500">
            <span>{metadata.category}</span>
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
              ·
            </span>
            <span>{metadata.status}</span>
          </div>

          <h1 className="mb-4 text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl">
            {metadata.title}
          </h1>

          <p className="mb-5 text-lg leading-relaxed text-zinc-500">{metadata.subtitle}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5 dark:border-zinc-800">
            <p className="text-sm tabular-nums text-zinc-400">
              {formatDateID(metadata.publishedAt)} · {minutes} menit baca
            </p>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-400 hover:text-black dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-white"
            >
              <FileText className="h-3.5 w-3.5" />
              PDF
            </a>
          </div>
        </header>

        <div className="xl:grid xl:grid-cols-[11rem_minmax(0,1fr)] xl:items-start xl:gap-14">
          {/* Kerangka pindah ke kiri, mengikuti kebiasaan dokumen: kerangka dulu,
              isi kemudian. Hanya muncul saat layar cukup lebar; di layar sempit
              isinya masih cukup pendek untuk digulir langsung. */}
          {outline.length > 0 && (
            <aside className="sticky top-24 hidden xl:block">
              <p className="mb-4 text-[10px] uppercase tracking-[0.16em] text-zinc-400">Isi</p>
              <ul className="space-y-2 border-l border-zinc-200 dark:border-zinc-800">
                {outline.map((entry) => (
                  <li key={entry.id}>
                    <a
                      href={`#${entry.id}`}
                      className={`-ml-px flex gap-2 border-l border-transparent py-0.5 text-[13px] leading-snug text-zinc-500 transition-colors hover:border-zinc-900 hover:text-black dark:hover:border-zinc-100 dark:hover:text-white ${
                        entry.level === 3 ? "pl-5" : "pl-3"
                      }`}
                    >
                      <span className="shrink-0 pt-px text-[10px] tabular-nums text-blue-600/80 dark:text-blue-400/80">
                        {entry.number}
                      </span>
                      <span>{entry.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <div className="min-w-0 max-w-2xl">
            {/* Abstrak diletakkan sebelum isi, seperti paper pada umumnya: pembaca
                bisa memutuskan lanjut atau berhenti tanpa menggulir seluruh dokumen. */}
            <div className="mb-12 border-l-2 border-zinc-900 pl-5 dark:border-zinc-100">
              <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-zinc-400">Abstrak</p>
              <p className="paper-serif text-[1.0625rem] leading-relaxed text-zinc-700 dark:text-zinc-300">
                {metadata.abstract}
              </p>
            </div>

            {metadata.stats && metadata.stats.length > 0 && (
              <dl className="mb-14 grid grid-cols-2 gap-px border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 md:grid-cols-4">
                {metadata.stats.map((stat) => (
                  <div key={stat.label} className="bg-white px-5 py-6 dark:bg-black">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block text-2xl font-semibold tabular-nums tracking-tight">
                        {stat.value}
                      </span>
                      <span className="mt-1 block text-xs leading-snug text-zinc-500">{stat.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@graph": [
                    {
                      "@type": "TechArticle",
                      "@id": `${pageUrl}#article`,
                      headline: metadata.title,
                      description: metadata.summary,
                      abstract: metadata.abstract,
                      inLanguage: "id-ID",
                      url: pageUrl,
                      datePublished: metadata.publishedAt,
                      wordCount: content.trim().split(/\s+/).filter(Boolean).length,
                      author: {
                        "@type": "Person",
                        name: SITE_NAME,
                        url: SITE_URL,
                      },
                      publisher: {
                        "@type": "Person",
                        name: SITE_NAME,
                        url: SITE_URL,
                      },
                      ...(metadata.keywords ? { keywords: metadata.keywords.join(", ") } : {}),
                    },
                    {
                      "@type": "BreadcrumbList",
                      itemListElement: [
                        { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
                        { "@type": "ListItem", position: 2, name: "Papers", item: absoluteUrl("/papers") },
                        { "@type": "ListItem", position: 3, name: metadata.title, item: pageUrl },
                      ],
                    },
                  ],
                }),
              }}
            />

            <article lang="id" className="paper-body prose prose-zinc max-w-none dark:prose-invert">
              <MDXRemote
                source={content}
                components={{ SensorArchitecture, TimelineFigure }}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [rehypeHeadingIds],
                  },
                }}
              />
            </article>

            {/* Blok kutipan: pembaca yang mau mengutip paper ini tidak perlu
                menyusun sendiri. */}
            <section className="mt-16">
              <h2 className="mb-4 text-sm uppercase tracking-[0.18em] text-zinc-500">Cara mengutip</h2>
              <p className="border-l-2 border-zinc-200 py-3 pl-4 font-mono text-xs leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                {citation}
              </p>
            </section>

            {(previous || next) && (
              <nav className="mt-16 grid gap-px border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 sm:grid-cols-2">
                {previous ? (
                  <Link href={`/papers/${previous.metadata.slug}`} className="group bg-white px-5 py-4 dark:bg-black">
                    <span className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                      <ArrowLeft className="h-3 w-3" />
                      Sebelumnya
                    </span>
                    <span className="block text-sm font-medium underline-offset-4 group-hover:underline">
                      {previous.metadata.title}
                    </span>
                  </Link>
                ) : (
                  <span className="hidden bg-white dark:bg-black sm:block" />
                )}

                {next && (
                  <Link
                    href={`/papers/${next.metadata.slug}`}
                    className="group bg-white px-5 py-4 text-right dark:bg-black"
                  >
                    <span className="mb-1 flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                      Berikutnya
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    <span className="block text-sm font-medium underline-offset-4 group-hover:underline">
                      {next.metadata.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}

            <footer className="mt-16 border-t border-zinc-200 pt-8 dark:border-zinc-800">
              <Link
                href="/papers"
                className="inline-flex items-center text-sm text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Semua papers
              </Link>
            </footer>
          </div>

        </div>
      </div>
    </section>
  );
}
