import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";

export const alt = "Professional Web & Mobile App Developer | SEO Specialist";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#030712",
          backgroundImage:
            "radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.25) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.25) 0%, transparent 50%)",
          padding: "80px",
          fontFamily: "sans-serif",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: "bold",
              color: "#ffffff",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            {siteConfig.developer.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "24px", fontWeight: "bold" }}>
              {siteConfig.developer.name}
            </span>
            <span style={{ fontSize: "16px", color: "#94a3b8" }}>
              {siteConfig.developer.title}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "18px",
              letterSpacing: "2px",
              color: "#38bdf8",
              fontWeight: 600,
              textTransform: "uppercase",
            }}
          >
            Full-Stack Developer & Solutions Architect
          </div>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1.15,
              maxWidth: "950px",
              background: "linear-gradient(135deg, #ffffff 0%, #cbd5e1 60%, #94a3b8 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Building Powerful Websites & Mobile Apps That Grow Your Business
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            fontSize: "18px",
            color: "#94a3b8",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "24px",
            width: "100%",
          }}
        >
          <span>Web Development</span>
          <span>•</span>
          <span>Mobile Applications</span>
          <span>•</span>
          <span>SEO Optimization</span>
          <span>•</span>
          <span>Maintenance</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
