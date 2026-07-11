import { HeroSection } from "@/components/sections/hero/hero-section";
import { ServicesSection } from "@/components/sections/services/services-section";
import { IndustriesSection } from "@/components/sections/industries/industries-section";
import { ProjectsSection } from "@/components/sections/projects/projects-section";
import { StatsSection } from "@/components/sections/stats/stats-section";
import { AboutSection } from "@/components/sections/about/about-section";
import { TestimonialsSection } from "@/components/sections/testimonials/testimonials-section";
import { ProcessSection } from "@/components/sections/process/process-section";
import { TechnologiesSection } from "@/components/sections/technologies/technologies-section";
import { PartnersSection } from "@/components/sections/partners/partners-section";
import { BlogSection } from "@/components/sections/blog/blog-section";
import { FAQSection } from "@/components/sections/faq/faq-section";
import { CTASection } from "@/components/sections/cta/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PartnersSection />
      <ServicesSection />
      <StatsSection />
      <IndustriesSection />
      <ProjectsSection />
      <AboutSection />
      <ProcessSection />
      <TechnologiesSection />
      <TestimonialsSection />
      <BlogSection />
      <FAQSection />
      <CTASection />
    </>
  );
}