import { ImageResponse } from "next/og";

export const runtime = "nodejs";

// Banner dekoratif untuk bagian atas halaman artikel.
// SENGAJA tanpa judul: judul artikel tetap ditampilkan sebagai <h1> di halaman,
// sehingga gambar ini hanya berperan sebagai latar, bukan pengganti teks.
// Lekukan gradasi dibuat konsisten dengan opengraph-image agar identitas visual
// tetap sama ketika tautan dibagikan.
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
            top: -280,
            right: -160,
            width: 760,
            height: 760,
            background: "#2563EB",
            borderRadius: "50%",
            filter: "blur(160px)",
            opacity: 0.32,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -320,
            left: -200,
            width: 720,
            height: 720,
            background: "#9333EA",
            borderRadius: "50%",
            filter: "blur(160px)",
            opacity: 0.26,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -180,
            left: -120,
            width: 600,
            height: 600,
            background: "#1D4ED8",
            borderRadius: "50%",
            filter: "blur(150px)",
            opacity: 0.18,
          }}
        />
        {/* Garis tipis di tengah sebagai aksen, sekadar penyeimbang komposisi */}
        <div
          style={{
            width: 420,
            height: 3,
            background: "linear-gradient(to right, #2563EB, #9333EA)",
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
