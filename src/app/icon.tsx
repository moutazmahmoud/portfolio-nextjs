import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Simple ink-blue tile with a paper-coloured "M".
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 14,
          background: "#1F3A5F",
        }}
      >
        <svg width="36" height="28" viewBox="0 0 36 28">
          <path
            d="M4 25 V4 L18 18 L32 4 V25"
            fill="none"
            stroke="#FAF8F4"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
