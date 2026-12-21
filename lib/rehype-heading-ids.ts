import { slugifyHeading } from "./paper-outline";

/**
 * Memberi id pada setiap h2/h3 hasil render MDX, supaya daftar isi di samping
 * halaman bisa menaut ke bagian yang tepat.
 *
 * Ditulis sendiri, tanpa rehype-slug, karena aturan id-nya harus sama persis
 * dengan yang dipakai extractOutline. Dua aturan berbeda berarti daftar isi
 * yang menunjuk ke tempat yang salah.
 */

type HastNode = {
  type?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
};

function textOf(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

export function rehypeHeadingIds() {
  return (tree: HastNode) => {
    const visit = (node: HastNode) => {
      if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3")) {
        node.properties = {
          ...(node.properties ?? {}),
          id: slugifyHeading(textOf(node)),
        };
      }
      (node.children ?? []).forEach(visit);
    };

    visit(tree);
  };
}
