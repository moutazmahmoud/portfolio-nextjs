import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import AfterLaunchSection from "@/components/AfterLaunchSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { getDictionary, isLocale } from "@/i18n/config";
import { SITE_URL } from "@/constants/site";
import { GITHUB_URL, LINKEDIN_URL } from "@/constants/contact";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: dict.meta.siteName,
    jobTitle: lang === "ar" ? "مطوّر أنظمة ومواقع مستقل" : "Independent Systems & Web Developer",
    url: `${SITE_URL}/${lang}`,
    sameAs: [GITHUB_URL, LINKEDIN_URL],
  };

  return (
    <div className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar dict={dict.nav} lang={lang} brand={dict.meta.siteName} />
      <main>
        <Hero dict={dict.hero} rtl={lang === "ar"} />
        <ProjectsSection dict={dict.work} />
        <ExperienceSection dict={dict.experience} />
        <ServicesSection dict={dict.services} cta={dict.servicesCta} />
        <ProcessSection dict={dict.process} />
        <AfterLaunchSection dict={dict.afterLaunch} />
        <AboutSection dict={dict.about} />
        <ContactSection dict={dict.contact} />
      </main>
    </div>
  );
}
