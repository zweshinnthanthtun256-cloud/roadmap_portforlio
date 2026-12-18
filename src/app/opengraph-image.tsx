import { ImageResponse } from "next/og";

export const alt = "Zwe Shin Thant Htun — ZSTH Engineering. Full-Stack Developer, Cloud Engineering, Data Engineering.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #060c18 0%, #0a1730 58%, #0a2033 100%)",
          color: "#e9eff9",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.10) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: "rgba(56,189,248,0.14)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 14,
                background: "linear-gradient(135deg, #2563eb, #0e9fc0)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              Z
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 25 }}>
              <span style={{ fontWeight: 600 }}>ZSTH</span>
              <span style={{ color: "#8fa3bd", fontWeight: 400 }}>Engineering</span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 18, color: "#7dd3fc", letterSpacing: 3 }}>
            SOFTWARE · CLOUD · DATA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <div style={{ display: "flex", fontSize: 21, color: "#38d4ea", letterSpacing: 3 }}>
            FULL-STACK DEVELOPER / CLOUD ENGINEERING / DATA ENGINEERING
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 80,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.02,
            }}
          >
            Zwe Shin Thant Htun
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 28,
              color: "#9fb1c9",
              lineHeight: 1.35,
            }}
          >
            Building Software, Engineering Cloud Infrastructure, and Transforming Data.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
            fontSize: 20,
            color: "#8fa3bd",
          }}
        >
          <span>{`zsth.engineering`}</span>
          <span style={{ color: "#7dd3fc" }}>Yangon, Myanmar · Open to remote opportunities</span>
        </div>
      </div>
    ),
    size,
  );
}
