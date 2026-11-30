import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// "M.M" monogram in the site's purple style.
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
          background: "linear-gradient(135deg, #7127BA 0%, #38126D 60%, #1A0B2E 100%)",
          color: "white",
          fontSize: 26,
          fontWeight: 800,
          letterSpacing: -1,
        }}
      >
        M<span style={{ color: "#d8b4fe" }}>.</span>M
      </div>
    ),
    size,
  );
}
