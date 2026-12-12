import { ImageResponse } from "next/og";
import { getBlogPosts } from "@/lib/blog";

export const runtime = "nodejs";
export const alt = "Artikel oleh Icho Ishamashi";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// OG image per artikel: gambar dibangun dari judul artikel itu sendiri,
// sehingga setiap tautan yang dibagikan menampilkan identitas artikelnya,
// bukan satu gambar generik milik domain.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPosts().find((item) => item.metadata.slug === slug);

  const title = post?.metadata.title ?? "Catatan Teknis";
  const tags = (post?.metadata.tags ?? []).slice(0, 2).join(" · ") || "Writing";
  const date = post?.metadata.publishedAt ?? "";

  // Judul panjang dikecilkan sedikit agar tidak meluber keluar kanvas.
  const titleSize = title.length > 90 ? 46 : title.length > 60 ? 56 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          background: "#0A0A0A",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Aksen gradasi halus */}
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -200,
            width: 720,
            height: 720,
            background: "#2563EB",
            borderRadius: "50%",
            filter: "blur(140px)",
            opacity: 0.28,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -300,
            left: -220,
            width: 680,
            height: 680,
            background: "#9333EA",
            borderRadius: "50%",
            filter: "blur(150px)",
            opacity: 0.22,
            display: "flex",
          }}
        />

        {/* Baris atas: label kategori + tanggal */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 600,
              color: "#93C5FD",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {tags}
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#71717A", fontWeight: 500 }}>{date}</div>
        </div>

        {/* Judul artikel */}
        <div
          style={{
            display: "flex",
            fontSize: titleSize,
            fontWeight: 800,
            color: "#FAFAFA",
            lineHeight: 1.18,
            letterSpacing: "-0.03em",
            maxWidth: 1000,
          }}
        >
          {title}
        </div>

        {/* Baris bawah: identitas penulis */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#2563EB",
                display: "flex",
              }}
            />
            <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#FAFAFA" }}>
              Icho Ishamashi
            </div>
            <div style={{ display: "flex", fontSize: 26, color: "#52525B", fontWeight: 500 }}>
              ishamashi.com
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
