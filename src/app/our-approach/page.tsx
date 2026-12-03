import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { OurApproachSection } from "@/components/sections/OurApproachSection";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How Aurent Legal structures initial conversations, strategic perspective, and clear direction.",
};

export default function OurApproachPage() {
  return (
    <>
      <PageHero
        label="OUR APPROACH"
        title="Thoughtful analysis. Clear direction."
        description="Every matter begins with listening carefully, framing the core questions, and outlining practical next steps."
        image="/images/office/conference-room.webp"
        imageAlt="Dark walnut conference room with natural directional daylight"
      />
      <OurApproachSection />
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="container-aurent text-center max-w-2xl space-y-6">
          <h2 className="font-serif text-3xl text-ink">
            Ready to explore the consultation interface?
          </h2>
          <p className="text-base text-muted">
            Preview how practice areas, professional profiles, and illustrative
            time slots come together.
          </p>
          <Link
            href="/consultation"
            className="inline-flex items-center gap-2 bg-bronze hover:bg-bronze-dark text-white px-7 py-3.5 rounded-full text-sm font-medium transition-colors"
          >
            <span>Schedule a Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
