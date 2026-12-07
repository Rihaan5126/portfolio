import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 18,
        backgroundImage: "linear-gradient(135deg, #0059c9, #00a6a6)",
        color: "#fbf3e3",
        fontSize: 42,
        fontWeight: 800,
        fontFamily: "sans-serif",
      }}
    >
      R
    </div>,
    { ...size },
  );
}
