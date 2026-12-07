import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = `${profile.name}: software, systems and AI engineering`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        color: "#052936",
        fontFamily: "sans-serif",
        backgroundColor: "#f7efdf",
      }}
    >
      <div style={{ display: "flex", fontSize: 28, color: "#3d5960" }}>
        {profile.heroKicker}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 96,
          lineHeight: 1.02,
        }}
      >
        <div style={{ display: "flex", fontWeight: 700, letterSpacing: -3 }}>
          {profile.heroTitle}
        </div>
      </div>

      <div style={{ display: "flex", fontSize: 30, color: "#3d5960", lineHeight: 1.4 }}>
        Underwater autonomy, a voxel engine in Rust, and ML tools.
      </div>
    </div>,
    { ...size },
  );
}
