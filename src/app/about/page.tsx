import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { AttorneysSection } from "@/components/sections/AttorneysSection";

export const metadata: Metadata = {
  title: "About Aurent Legal",
  description:
    "A considered approach to complexity. Learn about Aurent Legal's brand philosophy, values, and advisory concept.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="ABOUT AURENT"
        title="A considered approach to complexity."
        description="Aurent Legal is an independent legal services website concept by FortPixel, demonstrating contemporary editorial design and clarity-first advisory."
        image="/images/office/reception.webp"
        imageAlt="Aurent Legal reception with dark stone, walnut paneling, and bronze accents"
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="editorial-label text-bronze-dark">PHILOSOPHY</p>
            <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">
              Authority communicated through clarity and restraint.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Legal decisions rarely happen in isolation. They sit at the
              intersection of commercial strategy, personal priorities, and
              long-term risk. Our concept emphasizes thoughtful preparation,
              transparent communication, and calm, structured dialogue.
            </p>
            <p className="text-base text-muted leading-relaxed">
              Rather than relying on fabricated metrics or conventional legal
              clichés, Aurent Legal demonstrates how editorial typography,
              architectural photography, and intuitive digital tools can
              elevate professional services.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-sm overflow-hidden bg-espresso">
              <img
                src="/images/office/architectural-hallway.webp"
                alt="Historic stone architectural hallway with warm bronze wall sconces"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <AttorneysSection />

      <section className="bg-espresso text-ivory py-16 lg:py-20">
        <div className="container-aurent flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl text-white">
              Experience the consultation preview
            </h2>
            <p className="text-sm text-ivory/80 mt-2">
              Select a practice area and explore the interactive booking flow.
            </p>
          </div>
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
