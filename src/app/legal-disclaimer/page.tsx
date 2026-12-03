import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Legal Disclaimer",
  description: "Legal disclaimer for the Aurent Legal concept website.",
};

export default function LegalDisclaimerPage() {
  return (
    <>
      <PageHero label="INFORMATION" title="Legal Disclaimer" />
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent max-w-3xl bg-white p-8 md:p-12 rounded-sm border border-ink/10 space-y-6 text-sm text-muted leading-relaxed">
          <p>
            Aurent Legal is an independent legal services website concept by
            FortPixel. This website does not provide legal advice, legal
            representation, or professional legal services.
          </p>
          <p>
            All attorney profiles (Alexander Reed, Victoria Hayes, Daniel
            Mercer, and Olivia Bennett) are fictional, illustrative profiles.
            All practice area overviews and insight articles are general
            educational content only.
          </p>
          <p>
            Use of this website or its consultation preview does not establish
            a lawyer-client relationship.
          </p>
        </div>
      </section>
    </>
  );
}
