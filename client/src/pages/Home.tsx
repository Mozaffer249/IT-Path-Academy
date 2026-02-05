import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TrainingMethodsSection } from "@/components/sections/TrainingMethodsSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { TrainingFieldsSection } from "@/components/sections/TrainingFieldsSection";
import { StatisticsSection } from "@/components/sections/StatisticsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactCTASection } from "@/components/sections/ContactCTASection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <TrainingMethodsSection />
      <WhyChooseUsSection />
      <TrainingFieldsSection />
      <StatisticsSection />
      <CertificationsSection />
      <TestimonialsSection />
      <ContactCTASection />
    </main>
  );
}
