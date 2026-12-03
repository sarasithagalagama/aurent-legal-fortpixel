import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="relative bg-onyx text-white py-24 lg:py-32 overflow-hidden">
      <img
        src="/images/campaigns/final-cta-consultation.webp"
        alt="Two attorneys reviewing legal documents in a dark walnut conference room"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-right"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-onyx/95 via-onyx/75 to-onyx/25"
        aria-hidden="true"
      />

      <div className="relative z-10 container-aurent">
        <div className="max-w-xl space-y-6">
          <h2 className="font-serif text-[clamp(2.5rem,4vw,3.75rem)] leading-[1.08] text-white">
            Move forward
            <br />
            with confidence.
          </h2>
          <p className="text-base md:text-lg text-ivory/90 leading-relaxed">
            Every important decision begins with a conversation.
          </p>
          <div className="pt-2">
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2.5 bg-bronze hover:bg-bronze-dark text-white px-7 py-3.5 rounded-full text-sm font-medium transition-colors"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
