import { ImageResponse } from "next/og";
import { getProjects } from "@/lib/projects";

export const runtime = "nodejs";
export const alt = "Studi kasus oleh Icho Ishamashi";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// OG image per project: menampilkan nama proyek dan tech stack utamanya,
// sehingga pratinjau tautan berbeda untuk setiap studi kasus.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjects().find((item) => item.metadata.slug === slug);

  const title = project?.metadata.title ?? "Studi Kasus";
  const stack = (project?.metadata.techstack ?? []).slice(0, 3).join(" · ") || "Case Study";
  const titleSize = title.length > 60 ? 54 : title.length > 40 ? 62 : 72;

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
            top: -240,
            right: -180,
            width: 700,
            height: 700,
            background: "#059669",
            borderRadius: "50%",
            filter: "blur(150px)",
            opacity: 0.26,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -320,
            left: -240,
            width: 680,
            height: 680,
            background: "#2563EB",
            borderRadius: "50%",
            filter: "blur(150px)",
            opacity: 0.24,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 600,
              color: "#6EE7B7",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Case Study
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#71717A", fontWeight: 500 }}>
            {project?.metadata.publishedAt ?? ""}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: titleSize,
            fontWeight: 800,
            color: "#FAFAFA",
            lineHeight: 1.16,
            letterSpacing: "-0.03em",
            maxWidth: 1000,
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", gap: 14 }}>
            {stack.split(" · ").map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  fontSize: 22,
                  color: "#D4D4D8",
                  border: "1px solid #3F3F46",
                  borderRadius: 999,
                  padding: "8px 20px",
                  fontWeight: 500,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#FAFAFA" }}>Icho Ishamashi</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
