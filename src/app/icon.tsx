import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Same "MM" monogram as components/Logo.tsx, on a dark rounded tile.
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
          borderRadius: 16,
          background: "linear-gradient(135deg, #2C1250 0%, #11071f 100%)",
          border: "2px solid #693B93",
        }}
      >
        <svg width="50" height="24" viewBox="0 0 52 24">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3e8ff" />
              <stop offset="0.5" stopColor="#c084fc" />
              <stop offset="1" stopColor="#9857D3" />
            </linearGradient>
          </defs>
          <path
            d="M3 21 V3 L11 13 L19 3 V21 M27 21 V3 L35 13 L43 3 V21"
            fill="none"
            stroke="url(#g)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
