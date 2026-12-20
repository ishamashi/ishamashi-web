import { getBlogPosts } from "@/lib/blog";
import { getVentures } from "@/lib/ventures";
import { getClients } from "@/lib/clients";

export const baseUrl = "https://ishamashi.com"; // Ganti URL domain lu

export default async function sitemap() {
  const blogs = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.metadata.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const ventures = getVentures().map((venture) => ({
    url: `${baseUrl}/ventures/${venture.metadata.slug}`,
  }));

  const clients = getClients().map((client) => ({
    url: `${baseUrl}/clients/${client.metadata.slug}`,
  }));

  const routes = ["", "/blog", "/clients", "/ventures", "/about"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  return [...routes, ...clients, ...ventures, ...blogs];
}
