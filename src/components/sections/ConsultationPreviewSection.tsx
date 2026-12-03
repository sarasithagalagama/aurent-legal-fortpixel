"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PRACTICE_AREAS, getPracticeBySlug } from "@/data/practices";
import { ATTORNEYS, getAttorneyBySlug, getAttorneysForPractice } from "@/data/attorneys";
import { useConsultationStore } from "@/store/consultation";
import { formatDateISO } from "@/lib/availability";

export function ConsultationPreviewSection() {
  const router = useRouter();
  const {
    practiceSlug,
    attorneySlug,
    dateISO,
    durationMinutes,
    setPracticeSlug,
    setAttorneySlug,
    setDateISO,
  } = useConsultationStore();

  const selectedPractice = practiceSlug
    ? getPracticeBySlug(practiceSlug)
    : undefined;
  const availableAttorneys = practiceSlug
    ? getAttorneysForPractice(practiceSlug)
    : ATTORNEYS;
  const selectedAttorney =
    attorneySlug && attorneySlug !== "any"
      ? getAttorneyBySlug(attorneySlug)
      : undefined;

  const todayISO = formatDateISO(new Date());

  const handleContinue = () => {
    router.push("/consultation");
  };

  return (
    <section className="bg-white text-ink py-20 lg:py-28 border-t border-ink/10">
      <div className="container-aurent">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Dark Espresso Consultation Summary Panel */}
          <div className="lg:col-span-5 bg-espresso text-ivory p-8 md:p-10 rounded-sm flex flex-col justify-between">
            <div>
              <p className="editorial-label text-champagne mb-4">
                CONSULTATION SUMMARY
              </p>
              <h3 className="font-serif text-2xl text-white mb-6">
                Your illustrative selection
              </h3>

              <dl className="space-y-4 text-sm border-t border-white/15 pt-6">
                <div className="flex justify-between gap-4">
                  <dt className="text-ivory/65">Practice Area</dt>
                  <dd className="text-white font-medium text-right">
                    {selectedPractice ? selectedPractice.title : "Not yet selected"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ivory/65">Preferred Professional</dt>
                  <dd className="text-white font-medium text-right">
                    {attorneySlug === "any"
                      ? "Any Available Professional"
                      : selectedAttorney
                      ? selectedAttorney.name
                      : "Not yet selected"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ivory/65">Duration</dt>
                  <dd className="text-champagne font-medium text-right">
                    {durationMinutes} minutes
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ivory/65">Preferred Date</dt>
                  <dd className="text-white font-medium text-right">
                    {dateISO || "Select in next step"}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="text-xs text-ivory/60 mt-8 pt-6 border-t border-white/10 leading-relaxed">
              This consultation experience is an illustrative portfolio
              demonstration. No real appointment is reserved.
            </p>
          </div>

          {/* Right: Interactive Controls */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <p className="editorial-label text-bronze-dark">
                BEGIN A CONVERSATION
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] text-ink">
                A conversation can change your perspective.
              </h2>
              <p className="text-base text-muted leading-relaxed max-w-xl">
                Explore the consultation experience and select an area of
                interest. Your selections carry directly into the full booking
                interface.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label
                  htmlFor="preview-practice"
                  className="block text-xs font-medium uppercase tracking-wider text-muted mb-2"
                >
                  Practice Area
                </label>
                <select
                  id="preview-practice"
                  value={practiceSlug || ""}
                  onChange={(e) => setPracticeSlug(e.target.value || null)}
                  className="w-full bg-ivory border border-ink/15 rounded-sm px-4 py-3 text-sm text-ink focus:outline-none focus:border-bronze"
                >
                  <option value="">Select a practice area</option>
                  {PRACTICE_AREAS.map((p) => (
                    <option key={p.id} value={p.slug}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="preview-attorney"
                  className="block text-xs font-medium uppercase tracking-wider text-muted mb-2"
                >
                  Preferred Professional
                </label>
                <select
                  id="preview-attorney"
                  value={attorneySlug || ""}
                  onChange={(e) => setAttorneySlug(e.target.value || null)}
                  className="w-full bg-ivory border border-ink/15 rounded-sm px-4 py-3 text-sm text-ink focus:outline-none focus:border-bronze"
                >
                  <option value="">Any Available Professional</option>
                  {availableAttorneys.map((a) => (
                    <option key={a.id} value={a.slug}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="preview-date"
                  className="block text-xs font-medium uppercase tracking-wider text-muted mb-2"
                >
                  Preferred Date (Optional)
                </label>
                <input
                  id="preview-date"
                  type="date"
                  min={todayISO}
                  value={dateISO || ""}
                  onChange={(e) => setDateISO(e.target.value || null)}
                  className="w-full bg-ivory border border-ink/15 rounded-sm px-4 py-3 text-sm text-ink focus:outline-none focus:border-bronze"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleContinue}
                className="inline-flex items-center gap-2.5 bg-bronze hover:bg-bronze-dark text-white px-7 py-3.5 rounded-full text-sm font-medium transition-colors"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
