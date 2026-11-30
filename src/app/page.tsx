import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import WorkExperience from "@/components/WorkExperienceSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <WorkExperience />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <div className="h-20"></div>
    </div>
  );
}
