// TODO: update to the real domain after deploying (or set NEXT_PUBLIC_SITE_URL in Vercel).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://moutaz.vercel.app"
).replace(/\/$/, "");

// CV download. Put the PDF at public/cv/Moutaz-Mahmoud-CV.pdf, then set HAS_CV to true.
// TODO(content): add the CV PDF and flip this flag.
export const HAS_CV = false;
export const CV_URL = "/cv/Moutaz-Mahmoud-CV.pdf";
