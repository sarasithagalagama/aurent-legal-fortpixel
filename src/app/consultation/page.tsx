import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ConsultationBookingClient } from "@/components/consultation/ConsultationBookingClient";

export const metadata: Metadata = {
  title: "Schedule a Consultation",
  description:
    "Explore Aurent Legal's interactive consultation booking preview.",
};

export default function ConsultationPage() {
  return (
    <>
      <PageHero
        label="CONSULTATION"
        title="Schedule a Consultation"
        description="Select a practice area, preferred professional profile, and illustrative time slot to preview the consultation experience."
      />
      <section className="py-12 lg:py-20 bg-ivory">
        <div className="container-aurent">
          <Suspense
            fallback={
              <div className="p-12 bg-white rounded-sm text-center text-sm text-muted">
                Loading consultation interface...
              </div>
            }
          >
            <ConsultationBookingClient />
          </Suspense>
        </div>
      </section>
    </>
  );
}
