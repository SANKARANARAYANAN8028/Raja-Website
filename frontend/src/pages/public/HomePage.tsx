import { AboutSection } from "../../components/sections/about/AboutSection";
import { ContactSection } from "../../components/sections/contact/ContactSection";
import { CustomSections } from "../../components/sections/custom/CustomSections";
import { EducationSection } from "../../components/sections/education/EducationSection";
import { ExperienceSection } from "../../components/sections/experience/ExperienceSection";
import { HeroSection } from "../../components/sections/hero/HeroSection";
import { ProjectsSection } from "../../components/sections/projects/ProjectsSection";
import { ServicesSection } from "../../components/sections/services/ServicesSection";
import { SkillsSection } from "../../components/sections/skills/SkillsSection";
import { Footer } from "../../components/layout/Footer";
import { Navbar } from "../../components/layout/Navbar";
import { useSite } from "../../context/SiteContext";

export function HomePage() {
  const site = useSite();
  if (!site) return <div className="loading-screen">Loading portfolio…</div>;

  return (
    <>
      <Navbar />
      <div className="nav-offset" />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ServicesSection />
      <ExperienceSection />
      <EducationSection />
      <CustomSections />
      <ContactSection />
      <Footer />
    </>
  );
}
