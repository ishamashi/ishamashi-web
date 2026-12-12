import { getProjects } from "@/lib/projects";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, absoluteUrl, toIsoDate } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Github, ExternalLink } from "lucide-react"; // Kita butuh install icon pack ini
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm"; // <--- Tabel & fitur GFM

const prettyCodeOptions = {
  theme: "github-dark",
  keepBackground: true,
};

type ProjectParams = { params: Promise<{ slug: string }> };

// SEO per halaman project: judul dan deskripsi tidak boleh mewarisi root layout.
export async function generateMetadata({ params }: ProjectParams): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjects().find((item) => item.metadata.slug === slug);

  if (!project) {
    return { title: "Project tidak ditemukan" };
  }

  const url = absoluteUrl(`/projects/${slug}`);
  // Suffix nama situs sudah ditambahkan oleh title.template di root layout,
  // jadi di sini cukup judul mentahnya saja.
  const title = project.metadata.title;

  return {
    title,
    description: project.metadata.summary,
    keywords: project.metadata.techstack,
    authors: [{ name: SITE_NAME }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: project.metadata.summary,
      siteName: SITE_NAME,
      publishedTime: toIsoDate(project.metadata.publishedAt),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.metadata.summary,
    },
  };
}

export async function generateStaticParams() {
  const projects = getProjects();
  return projects.map((project) => ({
    slug: project.metadata.slug,
  }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjects().find((p) => p.metadata.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <section className="container mx-auto max-w-3xl py-20 px-4">
      {/* Tombol Back */}
      <a href="/projects" className="inline-flex items-center text-sm text-zinc-500 hover:text-black dark:hover:text-white transition-colors mb-8">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Projects
      </a>

      {/* Banner dekoratif. Gambar ini sengaja tanpa teks judul;
          judul tetap dibaca dari <h1> di bawah, jadi tidak ada informasi
          penting yang hanya tersedia sebagai gambar. */}
      <div className="mb-10 overflow-hidden rounded-xl border border-zinc-100 dark:border-zinc-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/projects/${slug}/banner`}
          alt=""
          width={1200}
          height={630}
          className="w-full h-auto aspect-[1200/630] object-cover"
        />
      </div>

      {/* Header Project */}
      <header className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight mb-4">{project.metadata.title}</h1>

        <p className="text-xl text-zinc-500 leading-relaxed mb-6">{project.metadata.summary}</p>

        {/* Tech Stack & Links */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-y border-zinc-100 dark:border-zinc-800 py-6">
          <div className="flex flex-wrap gap-2">
            {project.metadata.techstack?.map((tech) => (
              <Badge key={tech} variant="outline" className="text-sm py-1">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex gap-3">
            {project.metadata.link && (
              <Button asChild variant="default" size="sm">
                <a href={project.metadata.link} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  View Code
                </a>
              </Button>
            )}
            {/* Kalau mau nambah link demo nanti bisa disini */}
          </div>
        </div>
      </header>

      {/* JSON-LD: mengaitkan studi kasus dengan penulisnya */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.metadata.title,
            description: project.metadata.summary,
            dateCreated: toIsoDate(project.metadata.publishedAt),
            keywords: project.metadata.techstack?.join(", "),
            inLanguage: "id-ID",
            url: absoluteUrl(`/projects/${slug}`),
            // Gambar untuk rich result, sejajar dengan endpoint opengraph-image.
            image: {
              "@type": "ImageObject",
              url: absoluteUrl(`/projects/${slug}/opengraph-image`),
              width: 1200,
              height: 630,
            },
            author: {
              "@type": "Person",
              name: SITE_NAME,
              url: SITE_URL,
            },
          }),
        }}
      />

      {/* Isi Case Study */}
      <article className="prose prose-zinc dark:prose-invert max-w-none">
        <MDXRemote
          source={project.content}
          options={{
            mdxOptions: {
              // remark-gfm: wajib untuk tabel, strikethrough, dan autolink (fitur GFM)
              remarkPlugins: [remarkGfm],
              // @ts-ignore
              rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
            },
          }}
        />
      </article>
    </section>
  );
}
