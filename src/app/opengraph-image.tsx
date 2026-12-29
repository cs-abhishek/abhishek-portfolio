import { ImageResponse } from "next/og";

export const alt = "Abhishek Kumar — Software, Systems & Cloud Engineer";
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
          background:
            "radial-gradient(circle at 82% 28%, rgba(129, 140, 248, 0.30) 0%, rgba(56, 189, 248, 0.14) 28%, rgba(4, 5, 10, 1) 66%)",
          backgroundColor: "#04050A",
          padding: "64px 72px",
          color: "#F1F5F9",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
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
              gap: "12px",
              fontSize: "20px",
              letterSpacing: "0.18em",
              color: "#38BDF8",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                background: "#34D399",
              }}
            />
            AK // DEV
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(52, 211, 153, 0.35)",
              background: "rgba(15, 20, 35, 0.65)",
              fontSize: "18px",
              color: "#34D399",
            }}
          >
            Open to 2027 Internships &amp; Full-Time Roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "820px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Abhishek Kumar</span>
            <span
              style={{
                color: "#38BDF8",
                fontSize: "42px",
                fontWeight: 600,
                marginTop: "10px",
              }}
            >
              Software · Systems/C++ · Hybrid Cloud · AI
            </span>
          </div>
          <div style={{ fontSize: "24px", color: "#94A3B8", lineHeight: 1.4 }}>
            B.Tech CSE, Galgotias University (2023–2027) · NetDiag-Sim (512-Node C++17) ·
            HybridBridge (AWS VPC &amp; K8s) · ARC Prize 2026 Research
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94A3B8",
          }}
        >
          <span>github.com/cs-abhishek</span>
          <span>linkedin.com/in/csabhii</span>
          <span style={{ color: "#38BDF8" }}>?lens=fullstack · cloud · systems · ai</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
