import { getPaper } from "@/lib/papers";
import { renderPaperPdf } from "@/lib/paper-pdf";

// pdfkit butuh API Node, bukan edge runtime.
export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paper = getPaper(slug);

  if (!paper) {
    return new Response("Paper tidak ditemukan", { status: 404 });
  }

  const pdf = await renderPaperPdf(paper);

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      // inline supaya tautannya bisa dibuka langsung di peramban, bukan
      // dipaksa terunduh - pembaca sering hanya ingin melihat sekilas.
      "Content-Disposition": `inline; filename="${slug}.pdf"`,
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
