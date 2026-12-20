import { ImageResponse } from "next/og";
import { getVentures } from "@/lib/ventures";

export const runtime = "nodejs";
export const alt = "Venture oleh Icho Ishamashi";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// OG image per venture. Warna aksen dibedakan dari halaman klien supaya
// pratinjau tautan bisa dibedakan sekilas tanpa membaca teksnya.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const venture = getVentures().find((item) => item.metadata.slug === slug);

  const title = venture?.metadata.title ?? "Venture";
  const category = venture?.metadata.category ?? "Venture";
  const founded = venture?.metadata.foundedLabel ?? venture?.metadata.founded ?? "";
  const status = venture?.metadata.status ?? "";
  const stats = (venture?.metadata.stats ?? []).slice(0, 3);

  const titleSize = title.length > 42 ? 58 : title.length > 26 ? 68 : 78;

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
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -200,
            width: 720,
            height: 720,
            background: "#9333EA",
            borderRadius: "50%",
            filter: "blur(140px)",
            opacity: 0.26,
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
            background: "#2563EB",
            borderRadius: "50%",
            filter: "blur(150px)",
            opacity: 0.24,
            display: "flex",
          }}
        />

        {/* Baris atas: kategori + status */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 600,
              color: "#D8B4FE",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {category}
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#71717A", fontWeight: 500 }}>
            {[founded, status].filter(Boolean).join(" · ")}
          </div>
        </div>

        {/* Judul venture + angka utama */}
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              fontWeight: 800,
              color: "#FAFAFA",
              lineHeight: 1.14,
              letterSpacing: "-0.03em",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>

          {stats.length > 0 && (
            <div style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>
              {stats.map((stat) => (
                <div key={stat.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ display: "flex", fontSize: 36, fontWeight: 700, color: "#FAFAFA", lineHeight: 1.1, height: 44, alignItems: "center" }}>
                    {stat.value}
                  </div>
                  <div style={{ display: "flex", fontSize: 17, color: "#71717A", lineHeight: 1.2, height: 22 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Baris bawah: identitas */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#9333EA",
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
    ),
    { ...size }
  );
}
