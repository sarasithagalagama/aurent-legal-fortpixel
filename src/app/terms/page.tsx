import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Aurent Legal concept website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero label="INFORMATION" title="Terms of Use" />
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent max-w-3xl bg-white p-8 md:p-12 rounded-sm border border-ink/10 space-y-6 text-sm text-muted leading-relaxed">
          <p>
            This website is a self-initiated portfolio demonstration by
            FortPixel. By accessing this website, you acknowledge that Aurent
            Legal is a fictional brand concept and does not represent a
            licensed law firm or legal practice.
          </p>
          <p>
            The consultation booking interface and availability calendar are
            illustrative demonstrations only and do not reserve real
            appointments.
          </p>
        </div>
      </section>
    </>
  );
}
