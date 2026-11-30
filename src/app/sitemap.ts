import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { ar: `${SITE_URL}/ar`, en: `${SITE_URL}/en` };
  return (["ar", "en"] as const).map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: lang === "ar" ? 1 : 0.9,
    alternates: { languages },
  }));
}
