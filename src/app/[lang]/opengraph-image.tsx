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
  en: {
    name: "Moutaz Mahmoud",
    title: "Independent systems & web developer",
    headline: ["I build the systems and websites", "that make your business better"],
    stack: "Systems • Websites • Dashboards",
  },
  ar: {
    name: "معتز محمود",
    title: "مطوّر أنظمة ومواقع مستقل",
    headline: ["أبني الأنظمة والمواقع", "التي تجعل عملك أفضل"],
    stack: "أنظمة • مواقع • لوحات تحكم",
  },
} as const;

// Fetch a TTF from Google Fonts (a subset of only the characters we draw, for Latin).
// Arabic is fetched whole: subsets drop the shaping/ligature tables (e.g. lam-alef) Satori needs.
async function loadGoogleFont(family: string, weight: number, text: string, subset = true) {
  const url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}${subset ? `&text=${encodeURIComponent(text)}` : ""}`;
  const css = await (await fetch(url)).text();
  const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!match) throw new Error(`Could not load font ${family}`);
  return (await fetch(match[1])).arrayBuffer();
}

// Satori lays words out left to right, so Arabic lines are drawn as a row-reverse of
// words (each word is still shaped correctly by the font).
function Line({ text, rtl, gap = "0.14em" }: { text: string; rtl: boolean; gap?: string }) {
  if (!rtl) return <div style={{ display: "flex" }}>{text}</div>;
  return (
    <div style={{ display: "flex", flexDirection: "row-reverse", gap }}>
      {text.split(" ").map((w, i) => (
        <div key={i} style={{ display: "flex" }}>
          {w}
        </div>
      ))}
    </div>
  );
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isAr = lang === "ar";
  const t = isAr ? copy.ar : copy.en;
  const text = `${t.name}${t.title}${t.headline.join("")}${t.stack}`;

  // Same pairing as the site. Arabic headings use Markazi Text (Naskh style): Satori
  // cannot parse the GSUB tables of Noto Naskh Arabic or Amiri.
  const [headFamily, bodyFamily] = isAr
    ? ["Markazi+Text", "IBM+Plex+Sans+Arabic"]
    : ["Instrument+Serif", "Inter"];
  const fonts = [
    { name: "Heading", data: await loadGoogleFont(headFamily, isAr ? 700 : 400, text, !isAr), weight: 400 as const, style: "normal" as const },
    { name: "Body", data: await loadGoogleFont(bodyFamily, 400, text, !isAr), weight: 400 as const, style: "normal" as const },
    { name: "Body", data: await loadGoogleFont(bodyFamily, 700, text, !isAr), weight: 700 as const, style: "normal" as const },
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
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#FAF8F4",
          color: "#16181D",
          fontFamily: "Body",
        }}
      >
        <div style={{ display: "flex", flexDirection: isAr ? "row-reverse" : "row", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatar}
            width={96}
            height={96}
            style={{ borderRadius: 999, border: "2px solid #E4DFD5", background: "#F3F0E9" }}
            alt=""
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: isAr ? "flex-end" : "flex-start",
              margin: isAr ? "0 28px 0 0" : "0 0 0 28px",
            }}
          >
            <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
              <Line text={t.name} rtl={isAr} />
            </div>
            <div style={{ display: "flex", fontSize: 26, color: "#4A4E57" }}>
              <Line text={t.title} rtl={isAr} />
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Heading",
            flexDirection: "column",
            alignItems: isAr ? "flex-end" : "flex-start",
            fontSize: isAr ? 68 : 76,
            lineHeight: isAr ? 1.45 : 1.1,
            textAlign: isAr ? "right" : "left",
            justifyContent: isAr ? "flex-end" : "flex-start",
            maxWidth: 1040,
            alignSelf: isAr ? "flex-end" : "flex-start",
          }}
        >
          {t.headline.map((line) => (
            <Line key={line} text={line} rtl={isAr} />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: isAr ? "row-reverse" : "row",
            alignItems: "center",
            borderTop: "2px solid #E4DFD5",
            paddingTop: 24,
            fontSize: 26,
            color: "#1F3A5F",
          }}
        >
          <div style={{ display: "flex", width: 14, height: 14, borderRadius: 999, background: "#1F3A5F", margin: isAr ? "0 0 0 14px" : "0 14px 0 0" }} />
          <Line text={t.stack} rtl={isAr} />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
