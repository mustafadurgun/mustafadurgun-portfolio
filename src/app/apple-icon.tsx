import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#111315",
          borderRadius: 36,
          padding: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FAF9F6",
            fontSize: 78,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          MD
        </div>
        <div
          style={{
            marginTop: 14,
            width: 108,
            height: 10,
            borderRadius: 999,
            backgroundColor: "#6EE7B7",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
