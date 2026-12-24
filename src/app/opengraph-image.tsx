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
          padding: "56px 68px",
          backgroundColor: "#0d111a",
          backgroundImage:
            "radial-gradient(circle at 92% 96%, rgba(74, 108, 247, 0.5) 0%, rgba(99, 102, 241, 0.2) 38%, rgba(13, 17, 26, 0) 68%)",
          color: "#eef2ff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Monogram + Availability Pill */}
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
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#eef2ff",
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
              padding: "8px 18px",
              borderRadius: 9999,
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              fontSize: 18,
              fontWeight: 500,
              color: "#eef2ff",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                backgroundColor: "#34d399",
              }}
            />
            <span>{PROFILE.availabilityLabel}</span>
          </div>
        </div>

        {/* Center Editorial Hero */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            marginTop: 12,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 500,
              letterSpacing: "-0.01em",
              color: "#eef2ff",
            }}
          >
            {PROFILE.hero.greeting}
          </div>

          <div
            style={{
              width: 92,
              height: 2,
              backgroundColor: "rgba(238, 242, 255, 0.36)",
            }}
          />

          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.04,
              color: "#eef2ff",
            }}
          >
            {PROFILE.hero.headline}
          </div>

          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              maxWidth: 820,
              color: "#cbd5e1",
            }}
          >
            Building practical full-stack web applications with TypeScript,
            Next.js, Node.js, and PostgreSQL.
          </div>
        </div>

        {/* Bottom Proof Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: 22,
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {PROFILE.hero.coreStackStrip.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "6px 14px",
                  borderRadius: 9999,
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                  fontSize: 16,
                  color: "#eef2ff",
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: 16,
              color: "#94a3b8",
            }}
          >
            Featured: PharmaCore · UniSpend · LumenVault
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
