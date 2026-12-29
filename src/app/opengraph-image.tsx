import { ImageResponse } from "next/og";

export const alt = "Abhishek Kumar — Software Engineer";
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
            "radial-gradient(50% 60% at 15% 15%, rgba(255, 107, 53, 0.22) 0%, transparent 70%), radial-gradient(55% 65% at 88% 20%, rgba(124, 58, 237, 0.22) 0%, transparent 70%), radial-gradient(50% 55% at 65% 90%, rgba(16, 185, 129, 0.16) 0%, transparent 72%)",
          backgroundColor: "#F8F8FA",
          padding: "64px 72px",
          color: "#0F172A",
          fontFamily: "sans-serif",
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
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #0F172A 0%, #F26419 135%)",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              AK
            </div>
            <div style={{ fontSize: "22px", color: "#475569", fontWeight: 600 }}>
              ak2952001@gmail.com
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              backgroundColor: "rgba(255, 255, 255, 0.85)",
              fontSize: "18px",
              color: "#0F172A",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#10B981",
              }}
            />
            Open to 2027 roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "940px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Hi, I&apos;m Abhishek!</span>
            <span style={{ display: "flex", gap: "16px" }}>
              <span style={{ color: "#94A3B8", fontWeight: 500 }}>I&apos;m a</span>
              <span>Software Engineer</span>
            </span>
            <span style={{ color: "#F26419" }}>building systems &amp; cloud.</span>
          </div>
          <div style={{ fontSize: "24px", color: "#475569", lineHeight: 1.4, marginTop: "8px" }}>
            512-Node C++17 Engine · Hybrid AWS &amp; K8s · Enterprise Next.js · ARC Prize 2026
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(15, 23, 42, 0.1)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#64748B",
          }}
        >
          <span>abhishek-portfolio-five-lac.vercel.app</span>
          <span>github.com/cs-abhishek · linkedin.com/in/csabhii</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
