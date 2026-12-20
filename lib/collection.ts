import fs from "fs";
import path from "path";
import matter from "gray-matter";

/**
 * Pembaca koleksi MDX yang dipakai bersama oleh /clients dan /ventures.
 * Slug diambil dari nama file, jadi nama file = URL.
 */
export type CollectionItem<T> = {
  metadata: T & { slug: string };
  content: string;
};

export function loadCollection<T>(dir: string): CollectionItem<T>[] {
  const full = path.join(process.cwd(), dir);
  if (!fs.existsSync(full)) return [];

  return fs
    .readdirSync(full)
    .filter((file) => path.extname(file) === ".mdx")
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), "utf-8");
      const { data, content } = matter(raw);

      return {
        metadata: { ...data, slug: path.basename(file, ".mdx") } as T & { slug: string },
        content,
      };
    });
}
