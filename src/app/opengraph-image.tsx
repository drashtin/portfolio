import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const runtime = "edge";
export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#FFFFFF",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(3,105,161,0.14), transparent 45%), radial-gradient(circle at 85% 80%, rgba(124,58,237,0.14), transparent 45%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: "#0369A1",
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#0369A1",
            }}
          />
          {profile.title}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 92,
            fontWeight: 800,
            color: "#0F172A",
            lineHeight: 1.05,
          }}
        >
          {profile.name}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 34,
            color: "#475569",
            maxWidth: 900,
            lineHeight: 1.35,
          }}
        >
          Building scalable web apps with React, Next.js, Node.js & MongoDB.
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "auto",
            alignItems: "center",
            gap: 24,
            fontSize: 28,
            color: "#0F172A",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "10px 26px",
              borderRadius: 999,
              background: "#F8FAFC",
              border: "1px solid #E2E8F0",
            }}
          >
            {profile.domain}
          </div>
          <div style={{ display: "flex", color: "#475569" }}>
            {profile.location}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
