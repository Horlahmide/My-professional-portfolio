import { ImageResponse } from "next/og";
import { PROFILE } from "@/content/profile";

export const alt = `${PROFILE.name} — ${PROFILE.title}`;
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
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 92% 96%, rgba(74, 108, 247, 0.36) 0%, rgba(129, 156, 255, 0.16) 36%, #0d111a 72%)",
          backgroundColor: "#0d111a",
          color: "#eef2ff",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            <span>{PROFILE.monogram}</span>
            <span style={{ color: "#7c96ff" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.18)",
              backgroundColor: "rgba(255,255,255,0.08)",
              fontSize: 18,
              color: "#cbd5e1",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: "#10b981",
              }}
            />
            <span>{PROFILE.availabilityLabel}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 28,
              color: "#7c96ff",
              fontWeight: 600,
            }}
          >
            {PROFILE.hero.greeting}
          </div>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {PROFILE.hero.headline}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#cbd5e1",
              lineHeight: 1.45,
              maxWidth: 920,
            }}
          >
            {PROFILE.hero.supportingCopy}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 24,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {PROFILE.hero.coreStackStrip.map((tech) => (
              <div
                key={tech}
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.18)",
                  backgroundColor: "rgba(255,255,255,0.08)",
                  fontSize: 18,
                  color: "#eef2ff",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 18, color: "#94a3b8" }}>{PROFILE.location}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}