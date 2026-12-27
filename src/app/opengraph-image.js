import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * Generates a static 1200x630 Open Graph preview image matching the
 * dark terminal-inspired design system (no external font fetches required).
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(59, 130, 246, 0.22), transparent 72%)",
          padding: "56px",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            borderRadius: "20px",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            backgroundColor: "#111114",
            overflow: "hidden",
          }}
        >
          {/* Terminal header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 28px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              backgroundColor: "#18181b",
            }}
          >
            <div style={{ display: "flex", gap: "10px" }}>
              <div
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "9999px",
                  backgroundColor: "#ff5f56",
                }}
              />
              <div
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "9999px",
                  backgroundColor: "#ffbd2e",
                }}
              />
              <div
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "9999px",
                  backgroundColor: "#27c93f",
                }}
              />
            </div>
            <div
              style={{
                fontSize: "20px",
                color: "#8a8a94",
                fontFamily: "ui-monospace, monospace",
              }}
            >
              lawrence@dev:~
            </div>
            <div style={{ width: "62px" }} />
          </div>

          {/* Terminal body */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "56px 60px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "22px",
                  fontFamily: "ui-monospace, monospace",
                }}
              >
                <span style={{ color: "#38bdf8" }}>~</span>
                <span style={{ color: "#22c55e" }}>$</span>
                <span style={{ color: "#a1a1aa" }}>whoami</span>
              </div>

              <div
                style={{
                  fontSize: "72px",
                  fontWeight: 700,
                  color: "#f4f4f5",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}
              >
                {profile.name}
              </div>

              <div
                style={{
                  fontSize: "30px",
                  color: "#38bdf8",
                  fontFamily: "ui-monospace, monospace",
                }}
              >
                {profile.role}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                paddingTop: "28px",
                fontSize: "22px",
                color: "#a1a1aa",
                fontFamily: "ui-monospace, monospace",
              }}
            >
              <span>REST APIs · gRPC · Remittance &amp; Loan Systems</span>
              <span style={{ color: "#3b82f6" }}>Next.js</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
