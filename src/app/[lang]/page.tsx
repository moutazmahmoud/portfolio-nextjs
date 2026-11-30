import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { getDictionary, isLocale } from "@/i18n/config";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <div className="relative overflow-x-clip">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[900px]" />
      <Navbar dict={dict.nav} lang={lang} />
      <main>
        <Hero dict={dict.hero} />
        <ProjectsSection dict={dict.work} />
        <ExperienceSection dict={dict.experience} />
        <ServicesSection dict={dict.services} />
        <AboutSection dict={dict.about} />
        <ContactSection dict={dict.contact} />
      </main>
    </div>
  );
}
