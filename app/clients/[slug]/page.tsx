import { getClient, getClients, TIER_LABEL } from "@/lib/clients";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";

const prettyCodeOptions = {
  theme: "github-dark",
  keepBackground: true,
};

type ClientParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ClientParams): Promise<Metadata> {
  const { slug } = await params;
  const client = getClient(slug);

  if (!client) {
    return { title: "Klien tidak ditemukan" };
  }

  const url = absoluteUrl(`/clients/${slug}`);

  return {
    title: client.metadata.title,
    description: client.metadata.summary,
    authors: [{ name: SITE_NAME }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: client.metadata.title,
      description: client.metadata.summary,
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: client.metadata.title,
      description: client.metadata.summary,
    },
  };
}

export async function generateStaticParams() {
  return getClients().map((client) => ({ slug: client.metadata.slug }));
}

export default async function ClientPage({ params }: ClientParams) {
  const { slug } = await params;
  const client = getClient(slug);

  if (!client) {
    notFound();
  }

  const { metadata, content } = client;
  const pageUrl = absoluteUrl(`/clients/${slug}`);

  // Klien satu tingkat ditampilkan lebih dulu supaya pembaca berpindah ke
  // pekerjaan dengan skala yang sebanding, bukan ke arsip.
  const related = getClients()
    .filter((item) => item.metadata.slug !== slug)
    .sort((a, b) => {
      const ra = a.metadata.tier === metadata.tier ? 0 : 1;
      const rb = b.metadata.tier === metadata.tier ? 0 : 1;
      return ra - rb;
    })
    .slice(0, 4);
  const hasSystems = metadata.systems && metadata.systems.length > 0;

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
              <Link href="/clients" className="transition-colors hover:text-black dark:hover:text-white">
                Clients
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
            {TIER_LABEL[metadata.tier] ?? "Klien"}
          </p>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{metadata.title}</h1>

          <p className="text-zinc-600 dark:text-zinc-400">
            {metadata.sector}
            {metadata.location ? ` · ${metadata.location}` : ""}
          </p>

          <p className="text-zinc-600 dark:text-zinc-400">
            {metadata.role}
            {metadata.period ? ` · ${metadata.period}` : ""}
          </p>
        </header>

        {metadata.cover && (
          <div className="mb-12 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
            <Image
              src={metadata.cover}
              alt={`Cuplikan sistem ${metadata.title}`}
              width={1600}
              height={900}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        )}

        {/* Baris angka: empat fakta terkuat, tampil sebelum pembaca masuk ke cerita. */}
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
                  about: {
                    "@type": "Organization",
                    name: metadata.title,
                    ...(metadata.location
                      ? {
                          address: {
                            "@type": "PostalAddress",
                            addressLocality: metadata.location,
                          },
                        }
                      : {}),
                  },
                  ...(metadata.period ? { temporalCoverage: metadata.period } : {}),
                },
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
                    { "@type": "ListItem", position: 2, name: "Clients", item: absoluteUrl("/clients") },
                    { "@type": "ListItem", position: 3, name: metadata.title, item: pageUrl },
                  ],
                },
              ],
            }),
          }}
        />

        <article lang="id" className="prose prose-zinc dark:prose-invert max-w-none">
          <MDXRemote
            source={content}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                // @ts-ignore
                rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
              },
            }}
          />
        </article>

        {hasSystems && (
          <section className="mt-16">
            <h2 className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-10">
              {metadata.systems.length > 1 ? "Sistem yang dibangun" : "Sistem"}
            </h2>

            <ol className="space-y-14">
              {metadata.systems.map((system, index) => (
                <li key={system.name} className="border-t border-zinc-200 dark:border-zinc-800 pt-8">
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-2">
                    <h3 className="text-xl font-semibold tracking-tight leading-tight">
                      <span className="text-zinc-300 dark:text-zinc-600 tabular-nums mr-3 font-normal">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {system.name}
                    </h3>

                    <p className="text-xs text-zinc-400 tabular-nums shrink-0">
                      {[system.duration, system.team].filter(Boolean).join(" · ")}
                    </p>
                  </div>

                  {system.replaces && (
                    <p className="text-xs text-zinc-400 mb-5">
                      Menggantikan: <span className="text-zinc-500">{system.replaces}</span>
                    </p>
                  )}

                  {/* Dua kolom: penjelasan di kiri, alur sistem di kanan. */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                      {system.detail && (
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                          {system.detail}
                        </p>
                      )}

                      {system.stack && system.stack.length > 0 && (
                        <div className="mt-5">
                          <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400 mb-2">
                            Teknologi
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {system.stack.map((tech) => (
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
                    </div>

                    {system.flow && system.flow.length > 0 && (
                      <div className="md:border-l md:border-zinc-100 md:dark:border-zinc-800 md:pl-8">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400 mb-3">
                          Alur sistem
                        </p>

                        <ol className="space-y-0">
                          {system.flow.map((step, stepIndex) => {
                            const isLast = stepIndex === system.flow!.length - 1;
                            return (
                              <li key={step} className="flex gap-3">
                                <div className="flex flex-col items-center shrink-0">
                                  <span className="w-5 h-5 rounded-full border border-zinc-300 dark:border-zinc-700 text-[10px] tabular-nums text-zinc-500 flex items-center justify-center shrink-0">
                                    {stepIndex + 1}
                                  </span>
                                  {!isLast && (
                                    <span className="w-px flex-1 bg-zinc-200 dark:bg-zinc-800 my-1" />
                                  )}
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
                  </div>

                  {/* Bukti: tautan hanya dipasang kalau sistemnya memang bisa dibuka. */}
                  <div className="mt-6">
                    {system.link ? (
                      <a
                        href={system.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors border-b border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 pb-0.5"
                      >
                        {system.linkLabel ?? "Buka sistem"}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : system.evidence === "internal" ? (
                      <p className="text-xs text-zinc-400">
                        Sistem internal — berjalan untuk klien, tidak dapat ditampilkan publik.
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {metadata.results && metadata.results.length > 0 && (
          <section className="mt-14">
            <h2 className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-6">Hasil</h2>

            <ul className="space-y-4">
              {metadata.results.map((result) => (
                <li
                  key={result}
                  className="border-l-2 border-zinc-900 dark:border-zinc-100 pl-4 text-zinc-700 dark:text-zinc-300 leading-relaxed"
                >
                  {result}
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-6">Klien lain</h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-zinc-200 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
              {related.map((item) => (
                <li key={item.metadata.slug} className="bg-white dark:bg-black">
                  <Link href={`/clients/${item.metadata.slug}`} className="group block px-5 py-4">
                    <span className="block text-sm font-medium underline-offset-4 group-hover:underline">
                      {item.metadata.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-zinc-500">{item.metadata.sector}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <Link
            href="/clients"
            className="inline-flex items-center text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Semua klien
          </Link>
        </footer>
      </div>
    </section>
  );
}
