// Production domain on Vercel. Override with NEXT_PUBLIC_SITE_URL if a custom domain is added.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-nextjs-ebon-ten.vercel.app"
).replace(/\/$/, "");

// CV download. Put the PDF at public/cv/Moutaz-Mahmoud-CV.pdf, then set HAS_CV to true.
// TODO(content): add the CV PDF and flip this flag.
export const HAS_CV = false;
export const CV_URL = "/cv/Moutaz-Mahmoud-CV.pdf";
