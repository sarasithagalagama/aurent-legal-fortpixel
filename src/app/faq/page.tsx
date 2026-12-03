import type { Metadata } from "next";
import { FAQS } from "@/data/faq";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about the Aurent Legal concept website and consultation preview.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        label="FAQ"
        title="Frequently Asked Questions"
        description="Clarity on the Aurent Legal concept, illustrative profiles, and consultation preview."
      />
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent max-w-3xl space-y-4">
          {FAQS.map((faq) => (
            <div
              key={faq.id}
              className="bg-white p-6 md:p-8 rounded-sm border border-ink/10 space-y-2"
            >
              <span className="text-[11px] uppercase tracking-[0.16em] text-bronze-dark">
                {faq.category}
              </span>
              <h2 className="font-serif text-xl text-ink">{faq.question}</h2>
              <p className="text-sm text-muted leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
