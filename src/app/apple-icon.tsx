import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0b",
          borderRadius: 36,
          border: "4px solid #27272a",
        }}
      >
        <span
          style={{
            fontSize: 96,
            fontWeight: 800,
            color: "#ffde59",
            letterSpacing: "-0.04em",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          D
        </span>
      </div>
    ),
    { ...size }
  );
}
