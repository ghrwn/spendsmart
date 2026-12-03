import { ImageResponse } from "next/og";

export const alt = "SpendSmart personal finance dashboard";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px", background: "linear-gradient(135deg, #052e2b 0%, #065f46 60%, #047857 100%)", color: "white", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "18px", color: "#a7f3d0", fontSize: 24, fontWeight: 700, letterSpacing: 6 }}>
          <div style={{ width: 44, height: 5, background: "#a7f3d0" }} />
          PERSONAL FINANCE
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 42, fontSize: 76, lineHeight: 1.05, fontWeight: 800, letterSpacing: -3 }}>
          <span>SpendSmart</span>
          <span style={{ color: "#a7f3d0" }}>Make every peso count.</span>
        </div>
        <div style={{ display: "flex", marginTop: 38, fontSize: 27, color: "#d1fae5" }}>
          Track transactions. Set budgets. See the bigger picture.
        </div>
      </div>
    ),
    { ...size },
  );
}
