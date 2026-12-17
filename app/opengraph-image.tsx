import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Icho Ishamashi — Entrepreneur & Systems Operator";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#FAFAFA",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        fontFamily: "sans-serif",
      }}
    >
      {/* Top Row: Location Badge & Domain */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "8px 20px",
            borderRadius: "9999px",
            border: "1px solid #D4D4D8",
            background: "#FFFFFF",
            fontSize: 20,
            fontWeight: 500,
            color: "#52525B",
          }}
        >
          Based in Bali, Indonesia
        </div>

        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#18181B",
            letterSpacing: "-0.02em",
          }}
        >
          ishamashi.com
        </div>
      </div>

      {/* Center: Core Positioning Headline */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            color: "#18181B",
            lineHeight: 1.1,
          }}
        >
          Building ventures that work
        </div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            color: "#71717A",
            lineHeight: 1.1,
          }}
        >
          operationally and financially.
        </div>
      </div>

      {/* Bottom Row: Identity & Pillars */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          borderTop: "1px solid #E4E4E7",
          paddingTop: "28px",
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: "#18181B",
          }}
        >
          Icho Ishamashi — Entrepreneur &amp; Systems Operator
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: "#71717A",
          }}
        >
          Systems · Infrastructure · Property
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
