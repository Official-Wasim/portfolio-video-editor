import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${PROFILE.fullName} — ${PROFILE.roleLine}`;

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
          padding: "64px 72px",
          backgroundColor: "#F2F2EE",
          backgroundImage:
            "linear-gradient(to right, rgba(20,20,19,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,19,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#141413",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: "#E61D24",
              }}
            />
            {PROFILE.fullName}
          </div>

          <div
            style={{
              display: "flex",
              border: "2px solid #E61D24",
              backgroundColor: "#FFFFFF",
              padding: "8px 18px",
              fontSize: 18,
              fontWeight: 700,
              color: "#E61D24",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Portfolio 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 900,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
            }}
          >
            Clean cuts,
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 900,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
              color: "#6B6862",
            }}
          >
            good pacing.
          </div>
          <div style={{ fontSize: 28, color: "#4A4844", marginTop: 12 }}>
            Commercials · YouTube Documentaries · Short Reels · Color Grading
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(20,20,19,0.14)",
            paddingTop: 24,
            fontSize: 22,
            color: "#5C5954",
          }}
        >
          <span>{PROFILE.email}</span>
          <span style={{ color: "#141413", fontWeight: 700 }}>
            {PROFILE.handle} · Mumbai / Worldwide
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
