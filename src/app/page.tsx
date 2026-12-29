import { HeroSection } from "@/components/HeroSection";
import { ProofMetricsBand } from "@/components/ProofMetricsBand";
import {
  AboutSection,
  AdditionalProjectsSection,
  AnalyticalApproachSection,
  ExperienceSection,
  SkillsSection,
} from "@/components/EditorialSections";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProofMetricsBand />
      <AboutSection />
      <AnalyticalApproachSection />
      <SkillsSection />
      <FeaturedProjectsSection />
      <AdditionalProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
