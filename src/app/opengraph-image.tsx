import { ImageResponse } from "next/og";

export const alt = "G-Matrix India — Fiber Networks, RF Connectivity & IT Infrastructure";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #062a36 0%, #0a3d4d 50%, #0d5566 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#1a9b8e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            GM
          </div>
          <div style={{ fontSize: 28, fontWeight: 600 }}>G-Matrix India</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: 900,
            }}
          >
            Fiber · RF · Servers · Networks
          </div>
          <div style={{ fontSize: 26, color: "#9fd9d2", maxWidth: 820 }}>
            IT infrastructure & connectivity solutions in Mumbai for telecom,
            enterprise & government.
          </div>
        </div>

        <div style={{ fontSize: 20, color: "#2ec4b6" }}>matrixindia.netlify.app</div>
      </div>
    ),
    { ...size },
  );
}
