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
          backgroundColor: "#F7F7F5",
          padding: "64px 72px",
          color: "#111111",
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
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "#111111",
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
            <div style={{ fontSize: "22px", color: "#4B5563", fontWeight: 500 }}>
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
              border: "1px solid #E9E9E6",
              backgroundColor: "#FFFFFF",
              fontSize: "18px",
              color: "#111111",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#16A34A",
              }}
            />
            Open to 2027 roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Hi, I&apos;m Abhishek!</span>
            <span style={{ display: "flex", gap: "16px" }}>
              <span style={{ color: "#9A9AA0", fontWeight: 500 }}>I&apos;m a</span>
              <span>Software Engineer</span>
            </span>
            <span style={{ color: "#F26419" }}>building systems &amp; cloud.</span>
          </div>
          <div style={{ fontSize: "24px", color: "#4B5563", lineHeight: 1.4, marginTop: "8px" }}>
            B.Tech CSE · Galgotias University · React/Next.js · C++17 · AWS · AI Research
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E5E0",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#71717A",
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
