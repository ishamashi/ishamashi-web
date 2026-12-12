import { ImageResponse } from "next/og";

export const runtime = "nodejs";

// Banner dekoratif untuk bagian atas halaman studi kasus.
// Tanpa judul, dengan nada hijau/biru yang selaras dengan opengraph-image
// milik halaman project.
function render() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0A0A0A",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -180,
            width: 720,
            height: 720,
            background: "#059669",
            borderRadius: "50%",
            filter: "blur(160px)",
            opacity: 0.3,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -300,
            left: -200,
            width: 700,
            height: 700,
            background: "#2563EB",
            borderRadius: "50%",
            filter: "blur(160px)",
            opacity: 0.26,
          }}
        />
        <div
          style={{
            width: 420,
            height: 3,
            background: "linear-gradient(to right, #059669, #2563EB)",
            opacity: 0.5,
          }}
        />
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

export function GET() {
  return render();
}
