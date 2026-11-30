import { ImageResponse } from "next/og";
import { locales } from "@/i18n/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Moutaz Mahmoud | Frontend Developer";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const copy = {
  en: { name: "Moutaz Mahmoud", title: "Frontend Developer" },
  ar: { name: "معتز محمود", title: "مطوّر واجهات أمامية" },
} as const;

// Fetch a TTF subset from Google Fonts containing only the characters we draw.
async function loadGoogleFont(family: string, weight: number, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!match) throw new Error(`Could not load font ${family}`);
  return (await fetch(match[1])).arrayBuffer();
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isAr = lang === "ar";
  const t = isAr ? copy.ar : copy.en;
  const stack = "React • Next.js • TypeScript";
  const text = `${t.name}${t.title}${stack}`;

  const fonts = [
    {
      name: "Readex Pro",
      data: await loadGoogleFont("Readex+Pro", 700, text),
      weight: 700 as const,
      style: "normal" as const,
    },
    {
      name: "Readex Pro",
      data: await loadGoogleFont("Readex+Pro", 400, text),
      weight: 400 as const,
      style: "normal" as const,
    },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: isAr ? "flex-end" : "flex-start",
          padding: "0 96px",
          background: "#11071f",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(152,87,211,0.55), transparent 45%), radial-gradient(circle at 10% 90%, rgba(113,39,186,0.45), transparent 45%)",
          color: "white",
          fontFamily: "Readex Pro",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#c084fc",
            marginBottom: 12,
          }}
        >
          M.M
        </div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700, lineHeight: 1.1 }}>
          {t.name}
        </div>
        <div style={{ display: "flex", fontSize: 52, color: "#d8b4fe", marginTop: 16 }}>
          {t.title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            padding: "14px 28px",
            borderRadius: 999,
            border: "2px solid #693B93",
            background: "rgba(44,18,80,0.7)",
            fontSize: 30,
            color: "rgba(255,255,255,0.85)",
          }}
        >
          {stack}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
