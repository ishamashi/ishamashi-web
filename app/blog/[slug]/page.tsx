import { getBlogPosts } from "@/lib/blog";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL, absoluteUrl, toIsoDate } from "@/lib/seo";
import rehypePrettyCode from "rehype-pretty-code"; // <--- Import ini
import remarkGfm from "remark-gfm"; // <--- Tabel & fitur GFM

type BlogParams = { params: Promise<{ slug: string }> };

// Tanggal dibaca langsung dari string "YYYY-MM-DD", bukan lewat objek Date.
// Alasannya: new Date("2026-12-13") dianggap tengah malam UTC, sehingga di
// zona waktu negatif tanggalnya bisa mundur sehari. Pembacaan string bebas
// dari masalah itu dan hasilnya sama di server mana pun.
const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

function formatDateID(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value ?? "");
  if (!match) return value;

  const [, year, month, day] = match;
  const monthIndex = Number(month) - 1;
  if (monthIndex < 0 || monthIndex > 11) return value;

  return `${Number(day)} ${MONTHS_ID[monthIndex]} ${year}`;
}

// SEO per artikel: tanpa ini semua artikel mewarisi judul root layout,
// sehingga mesin pencari melihat semua halaman sebagai halaman yang sama.
export async function generateMetadata({ params }: BlogParams): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPosts().find((item) => item.metadata.slug === slug);

  if (!post) {
    return { title: "Artikel tidak ditemukan" };
  }

  const url = absoluteUrl(`/blog/${slug}`);
  const title = post.metadata.title;

  return {
    title,
    description: post.metadata.summary,
    keywords: post.metadata.tags,
    authors: [{ name: SITE_NAME }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: post.metadata.summary,
      siteName: SITE_NAME,
      publishedTime: toIsoDate(post.metadata.publishedAt),
      tags: post.metadata.tags,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.metadata.summary,
    },
  };
}

// Komponen kustom untuk MDX (biar lu bisa styling elemen spesifik nanti)
const components = {
  h1: (props: any) => <h1 {...props} className="text-3xl font-bold mt-8 mb-4" />,
  h2: (props: any) => <h2 {...props} className="text-2xl font-semibold mt-8 mb-4" />,
  p: (props: any) => <p {...props} className="leading-7 [&:not(:first-child)]:mt-6" />,
  // Lu bisa tambah komponen React lain di sini (chart, alert, dll)
};

const prettyCodeOptions = {
  theme: "github-dark", // Tema warna (bisa ganti: 'one-dark-pro', 'dracula', dll)
  keepBackground: true,
};

export async function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((post) => ({
    slug: post.metadata.slug,
  }));
}

export default async function Blog({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPosts().find((post) => post.metadata.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <section className="container mx-auto max-w-6xl py-20 px-4">
      {/* Bingkai mengikuti lebar halaman lain; kolom baca selebar blok paper (56.5rem) dipusatkan di
          dalamnya supaya tidak menggantung di kiri dengan sisa ruang di kanan. */}
      <div className="mx-auto w-full max-w-[56.5rem]">
        {/* Kembali ke daftar tulisan, bukan ke beranda: navbar sudah menyediakan
            tautan beranda, jadi mundur ke beranda berarti mundur dua langkah. */}
        <Link
          href="/blog"
          className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 mb-8 inline-block transition-colors"
        >
          ← Back to writing
        </Link>

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tighter mb-2">{post.metadata.title}</h1>
          <div className="flex justify-between items-center text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            <time dateTime={toIsoDate(post.metadata.publishedAt)}>
              {formatDateID(post.metadata.publishedAt)}
            </time>
          </div>
        </div>

        {/* JSON-LD: membantu mesin pencari mengaitkan artikel dengan penulisnya */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.metadata.title,
              description: post.metadata.summary,
              datePublished: toIsoDate(post.metadata.publishedAt),
              dateModified: toIsoDate(post.metadata.publishedAt),
              keywords: post.metadata.tags?.join(", "),
              inLanguage: "id-ID",
              // Google membaca gambar dari schema, bukan dari og:image.
              // URL menunjuk ke endpoint opengraph-image yang digenerate per artikel.
              image: {
                "@type": "ImageObject",
                url: absoluteUrl(`/blog/${slug}/opengraph-image`),
                width: 1200,
                height: 630,
              },
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": absoluteUrl(`/blog/${slug}`),
              },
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
            }),
          }}
        />

        {/* Artikel Content */}
        <article lang="id" className="prose prose-zinc dark:prose-invert max-w-none">
          <MDXRemote
            source={post.content}
            options={{
              mdxOptions: {
                // remark-gfm: wajib untuk tabel, strikethrough, dan autolink (fitur GFM)
                remarkPlugins: [remarkGfm],
                // @ts-ignore - kadang typescript rewel sama tipe plugin, ignore aja aman
                rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
              },
            }}
          />
        </article>
      </div>
    </section>
  );
}
