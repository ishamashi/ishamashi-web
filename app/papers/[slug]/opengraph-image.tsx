import { ImageResponse } from "next/og";
import { getPapers } from "@/lib/papers";

export const runtime = "nodejs";
export const alt = "Paper oleh Icho Ishamashi";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

function formatDateID(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value ?? "");
  if (!match) return value ?? "";
  const [, year, month, day] = match;
  const index = Number(month) - 1;
  if (index < 0 || index > 11) return value;
  return `${Number(day)} ${MONTHS_ID[index]} ${year}`;
}

// OG image per paper. Aksen kuning dipakai supaya pratinjau tautan bisa
// dibedakan dari klien (biru-hijau) dan venture (ungu) tanpa membaca teks.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paper = getPapers().find((item) => item.metadata.slug === slug);

  const title = paper?.metadata.title ?? "Paper";
  const category = paper?.metadata.category ?? "Paper";
  const date = formatDateID(paper?.metadata.publishedAt ?? "");
  const stats = (paper?.metadata.stats ?? []).slice(0, 3);

  const titleSize = title.length > 42 ? 54 : title.length > 26 ? 64 : 76;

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
            background: "#F59E0B",
            borderRadius: "50%",
            filter: "blur(140px)",
            opacity: 0.22,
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
            background: "#0D9488",
            borderRadius: "50%",
            filter: "blur(150px)",
            opacity: 0.2,
            display: "flex",
          }}
        />

        {/* Baris atas: label PAPER + kategori, tanggal di kanan */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                fontSize: 20,
                fontWeight: 700,
                color: "#0A0A0A",
                background: "#FCD34D",
                padding: "6px 14px",
                borderRadius: 6,
                letterSpacing: "0.12em",
              }}
            >
              PAPER
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 24,
                fontWeight: 600,
                color: "#FCD34D",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {category}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#71717A", fontWeight: 500 }}>{date}</div>
        </div>

        {/* Judul + angka utama */}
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
                  <div
                    style={{
                      display: "flex",
                      fontSize: 34,
                      fontWeight: 700,
                      color: "#FAFAFA",
                      lineHeight: 1.1,
                      height: 42,
                      alignItems: "center",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ display: "flex", fontSize: 17, color: "#71717A", lineHeight: 1.2, height: 22 }}>
                    {stat.label}
                  </div>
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
              background: "#F59E0B",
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
