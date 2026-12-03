"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useConsultationStore } from "@/store/consultation";
import { getPracticeBySlug } from "@/data/practices";
import { getAttorneyBySlug } from "@/data/attorneys";

export default function ConsultationConfirmationPage() {
  const router = useRouter();
  const {
    practiceSlug,
    attorneySlug,
    format,
    dateISO,
    timeSlot,
    durationMinutes,
    previewReference,
    reset,
  } = useConsultationStore();

  const practice = practiceSlug ? getPracticeBySlug(practiceSlug) : undefined;
  const attorney =
    attorneySlug && attorneySlug !== "any"
      ? getAttorneyBySlug(attorneySlug)
      : undefined;

  const handleStartAnother = () => {
    reset();
    router.push("/consultation");
  };

  return (
    <section className="bg-ivory py-20 lg:py-28">
      <div className="container-aurent max-w-3xl">
        <div className="bg-white p-8 md:p-12 rounded-sm border border-ink/10 space-y-8">
          <div className="flex items-center gap-3 text-bronze-dark">
            <CheckCircle2 className="w-7 h-7" />
            <span className="editorial-label">PREVIEW CONFIRMATION</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-serif text-3xl md:text-4xl text-ink">
              Consultation Preview Complete
            </h1>
            <p className="text-sm text-muted leading-relaxed">
              No real consultation has been scheduled. This website does not
              provide legal advice or establish a lawyer-client relationship.
            </p>
          </div>

          <div className="bg-espresso text-ivory p-6 rounded-sm space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-xs uppercase tracking-wider text-champagne">
                Preview Reference
              </span>
              <span className="font-mono text-sm text-white">
                {previewReference || "AUR-PREVIEW"}
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs text-ivory/60">Practice Area</dt>
                <dd className="text-white font-medium mt-0.5">
                  {practice ? practice.title : "Not selected"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ivory/60">Professional</dt>
                <dd className="text-white font-medium mt-0.5">
                  {attorneySlug === "any"
                    ? "Any Available Professional"
                    : attorney
                    ? attorney.name
                    : "Not selected"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ivory/60">Format</dt>
                <dd className="text-white font-medium mt-0.5 capitalize">
                  {format === "online"
                    ? "Online Consultation"
                    : "In-Person Consultation Preview"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ivory/60">Date &amp; Time</dt>
                <dd className="text-white font-medium mt-0.5">
                  {dateISO && timeSlot
                    ? `${dateISO} at ${timeSlot} (${durationMinutes} min)`
                    : "Not selected"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-onyx hover:bg-espresso text-ivory px-6 py-3 rounded-full text-sm font-medium transition-colors"
            >
              Return to Home
            </Link>
            <Link
              href="/practice-areas"
              className="inline-flex items-center gap-2 border border-ink/20 hover:border-ink text-ink px-6 py-3 rounded-full text-sm font-medium transition-colors"
            >
              Explore Practice Areas
            </Link>
            <button
              type="button"
              onClick={handleStartAnother}
              className="inline-flex items-center gap-2 text-sm font-medium text-bronze-dark hover:text-ink transition-colors ml-auto"
            >
              <span>Start Another Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
