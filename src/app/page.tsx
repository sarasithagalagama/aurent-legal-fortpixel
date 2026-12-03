import { HeroSection } from "@/components/sections/HeroSection";
import { FirmIntroduction } from "@/components/sections/FirmIntroduction";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { PracticeAreasSection } from "@/components/sections/PracticeAreasSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { AttorneysSection } from "@/components/sections/AttorneysSection";
import { OurApproachSection } from "@/components/sections/OurApproachSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { ConsultationPreviewSection } from "@/components/sections/ConsultationPreviewSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FirmIntroduction />
      <BrandStatement />
      <PracticeAreasSection />
      <IndustriesSection />
      <AttorneysSection />
      <OurApproachSection />
      <InsightsSection />
      <ConsultationPreviewSection />
      <FinalCtaSection />
    </>
  );
}
