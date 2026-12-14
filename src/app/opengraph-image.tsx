import { ImageResponse } from "next/og";

export const alt = "Sief Ali — From Microcontrollers to Software Products";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "76px",
          background: "linear-gradient(135deg, #09090b 0%, #18181b 58%, #052e2b 100%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#6ee7b7", fontSize: 24 }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#34d399" }} />
          <span>SIEF ALI · PORTFOLIO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 66, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            <span>From Microcontrollers</span>
            <span>to Software Products</span>
          </div>
          <div style={{ display: "flex", fontSize: 27, color: "#a1a1aa" }}>
            Student developer · Embedded systems · Backend · Full-stack
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 21, color: "#a1a1aa" }}>
          <span>Building across hardware and software</span>
          <span style={{ color: "#6ee7b7" }}>sief.is-a.dev</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
