import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/blog";
import { getClients } from "@/lib/clients";
import { getPapers } from "@/lib/papers";
import { getVentures } from "@/lib/ventures";
import { SITE_URL } from "@/lib/seo";

// Sitemap sengaja tidak menulis lastModified untuk halaman yang tanggal
// perubahannya tidak benar-benar diketahui. Sebelumnya semua URL memakai
// tanggal build, sehingga setiap deploy mengklaim seluruh situs berubah —
// sinyal yang salah dan lama-lama diabaikan mesin pencari. Untuk halaman
// klien dan venture, tanggal hanya diisi kalau frontmatter punya "updated".

type Entry = MetadataRoute.Sitemap[number];

function entry(
  path: string,
  options: { lastModified?: string; changeFrequency?: Entry["changeFrequency"]; priority?: number } = {}
): Entry {
  return {
    url: `${SITE_URL}${path}`,
    ...(options.lastModified ? { lastModified: options.lastModified } : {}),
    ...(options.changeFrequency ? { changeFrequency: options.changeFrequency } : {}),
    ...(options.priority !== undefined ? { priority: options.priority } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const home = [entry("", { changeFrequency: "weekly", priority: 1 })];

  const indexes = [
    entry("/clients", { changeFrequency: "weekly", priority: 0.9 }),
    entry("/ventures", { changeFrequency: "monthly", priority: 0.9 }),
    entry("/papers", { changeFrequency: "monthly", priority: 0.85 }),
    entry("/blog", { changeFrequency: "weekly", priority: 0.8 }),
    entry("/about", { changeFrequency: "monthly", priority: 0.7 }),
  ];

  const clients = getClients().map((client) =>
    entry(`/clients/${client.metadata.slug}`, {
      // Halaman besar lebih sering berubah daripada arsip.
      changeFrequency: "monthly",
      priority: client.metadata.tier === "large" ? 0.8 : client.metadata.tier === "medium" ? 0.7 : 0.5,
    })
  );

  const ventures = getVentures().map((venture) =>
    entry(`/ventures/${venture.metadata.slug}`, {
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const papers = getPapers().map((paper) =>
    entry(`/papers/${paper.metadata.slug}`, {
      lastModified: paper.metadata.publishedAt,
      changeFrequency: "yearly",
      priority: 0.7,
    })
  );

  const posts = getBlogPosts().map((post) =>
    entry(`/blog/${post.metadata.slug}`, {
      lastModified: post.metadata.publishedAt,
      changeFrequency: "yearly",
      priority: 0.6,
    })
  );

  return [...home, ...indexes, ...clients, ...ventures, ...papers, ...posts];
}
