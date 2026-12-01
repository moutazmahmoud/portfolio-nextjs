import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { locales } from "@/i18n/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Moutaz Mahmoud | Independent Systems & Web Developer";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const copy = {
  en: { name: "Moutaz Mahmoud", title: "Independent Systems & Web Developer", stack: "Systems • Websites • Dashboards" },
  ar: { name: "معتز محمود", title: "مطوّر أنظمة ومواقع مستقل", stack: "أنظمة • مواقع • لوحات تحكم" },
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
  const stack = t.stack;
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

  // Satori can't decode WebP, so the OG card uses a PNG copy of the avatar.
  const avatar = `data:image/png;base64,${(
    await readFile(path.join(process.cwd(), "public", "avatar-og.png"))
  ).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: isAr ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 72px",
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
            flexDirection: "column",
            alignItems: isAr ? "flex-end" : "flex-start",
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
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
          {t.name}
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#d8b4fe", marginTop: 14 }}>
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
        <div
          style={{
            display: "flex",
            flexShrink: 0,
            width: 300,
            height: 300,
            borderRadius: 999,
            padding: 10,
            border: "3px solid rgba(192,132,252,0.75)",
            boxShadow: "0 0 80px rgba(192,132,252,0.55)",
            background: "radial-gradient(circle at 50% 35%, #3b1670 0%, #1f0b3d 60%, #11071f 100%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={avatar} width={274} height={274} style={{ borderRadius: 999 }} alt="" />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
