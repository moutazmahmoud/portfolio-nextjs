import WorkExperience from "@/components/WorkExperienceSection";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <Hero />
      <WorkExperience />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <div className="h-20"></div>
    </div>
  );
}
