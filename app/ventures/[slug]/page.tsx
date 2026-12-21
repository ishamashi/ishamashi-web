import { getVenture, getVentures } from "@/lib/ventures";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";
import remarkGfm from "remark-gfm";

type VentureParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: VentureParams): Promise<Metadata> {
  const { slug } = await params;
  const venture = getVenture(slug);

  if (!venture) {
    return { title: "Venture tidak ditemukan" };
  }

  const url = absoluteUrl(`/ventures/${slug}`);

  return {
    title: venture.metadata.title,
    description: venture.metadata.summary,
    authors: [{ name: SITE_NAME }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: venture.metadata.title,
      description: venture.metadata.summary,
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: venture.metadata.title,
      description: venture.metadata.summary,
    },
  };
}

export async function generateStaticParams() {
  return getVentures().map((venture) => ({ slug: venture.metadata.slug }));
}

export default async function VenturePage({ params }: VentureParams) {
  const { slug } = await params;
  const venture = getVenture(slug);

  if (!venture) {
    notFound();
  }

  const { metadata, content } = venture;
  const pageUrl = absoluteUrl(`/ventures/${slug}`);
  const related = getVentures()
    .filter((item) => item.metadata.slug !== slug)
    .slice(0, 3);

  return (
    <section className="container mx-auto max-w-6xl py-20 px-4">
      {/* Bingkai mengikuti lebar halaman lain; kolom baca selebar blok paper (56.5rem) dipusatkan di
          dalamnya supaya tidak menggantung di kiri dengan sisa ruang di kanan. */}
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
              <Link href="/ventures" className="transition-colors hover:text-black dark:hover:text-white">
                Ventures
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="max-w-[16rem] truncate text-zinc-700 dark:text-zinc-300">
              {metadata.title}
            </li>
          </ol>
        </nav>

        <header className="mb-12">
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 mb-4">
            {metadata.category}
          </p>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{metadata.title}</h1>

          <p className="text-zinc-600 dark:text-zinc-400">
            {metadata.role} · Sejak {metadata.foundedLabel ?? metadata.founded} · {metadata.status}
          </p>
        </header>

        {metadata.stats && metadata.stats.length > 0 && (
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-200 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 mb-14">
            {metadata.stats.map((stat) => (
              <div key={stat.label} className="bg-white dark:bg-black px-5 py-6">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-2xl font-semibold tracking-tight tabular-nums">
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
                  "@type": "CreativeWork",
                  "@id": `${pageUrl}#work`,
                  name: metadata.title,
                  description: metadata.summary,
                  inLanguage: "id-ID",
                  url: pageUrl,
                  creator: {
                    "@type": "Person",
                    name: SITE_NAME,
                    url: SITE_URL,
                  },
                  ...(metadata.stack && metadata.stack.length > 0
                    ? { keywords: metadata.stack.join(", ") }
                    : {}),
                  ...(metadata.founded ? { dateCreated: metadata.founded } : {}),
                },
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
                    { "@type": "ListItem", position: 2, name: "Ventures", item: absoluteUrl("/ventures") },
                    { "@type": "ListItem", position: 3, name: metadata.title, item: pageUrl },
                  ],
                },
              ],
            }),
          }}
        />

        {metadata.stack && metadata.stack.length > 0 && (
          <div className="mb-12">
            <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400 mb-2">Teknologi</p>
            <div className="flex flex-wrap gap-1.5">
              {metadata.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 text-zinc-500"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {metadata.flow && metadata.flow.length > 0 && (
          <div className="mb-12 border-t border-zinc-200 dark:border-zinc-800 pt-6">
            <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400 mb-3">Alur sistem</p>

            <ol className="space-y-0">
              {metadata.flow.map((step, index) => {
                const isLast = index === metadata.flow!.length - 1;
                return (
                  <li key={step} className="flex gap-3">
                    <div className="flex flex-col items-center shrink-0">
                      <span className="w-5 h-5 rounded-full border border-zinc-300 dark:border-zinc-700 text-[10px] tabular-nums text-zinc-500 flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      {!isLast && <span className="w-px flex-1 bg-zinc-200 dark:bg-zinc-800 my-1" />}
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed pb-3">
                      {step}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        <article lang="id" className="prose prose-zinc dark:prose-invert max-w-none">
          <MDXRemote
            source={content}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </article>

        {metadata.highlights && metadata.highlights.length > 0 && (
          <section className="mt-14">
            <h2 className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-6">
              Yang perlu diketahui
            </h2>

            <ul className="space-y-4">
              {metadata.highlights.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-zinc-900 dark:border-zinc-100 pl-4 text-zinc-700 dark:text-zinc-300 leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-6">Venture lain</h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-zinc-200 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
              {related.map((item) => (
                <li key={item.metadata.slug} className="bg-white dark:bg-black">
                  <Link href={`/ventures/${item.metadata.slug}`} className="group block px-5 py-4">
                    <span className="block text-sm font-medium underline-offset-4 group-hover:underline">
                      {item.metadata.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-zinc-500">{item.metadata.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <Link
            href="/ventures"
            className="inline-flex items-center text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Semua ventures
          </Link>
        </footer>
      </div>
    </section>
  );
}
