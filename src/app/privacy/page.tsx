import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "Privacy notice for the Aurent Legal concept website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero label="INFORMATION" title="Privacy Notice" />
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent max-w-3xl bg-white p-8 md:p-12 rounded-sm border border-ink/10 space-y-6 text-sm text-muted leading-relaxed">
          <p>
            Aurent Legal is an independent portfolio concept website designed
            and developed by FortPixel.
          </p>
          <p>
            Any information entered into the consultation preview or contact
            demonstration forms remains strictly in local browser memory for
            the duration of your session. It is not transmitted to external
            servers and is not persisted in localStorage.
          </p>
          <p>
            Please do not enter confidential, sensitive, or personally
            identifiable legal information into any field on this website.
          </p>
        </div>
      </section>
    </>
  );
}
