"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldAlert,
  UserCheck,
  Video,
  Building2,
} from "lucide-react";
import { PRACTICE_AREAS, getPracticeBySlug } from "@/data/practices";
import {
  ATTORNEYS,
  getAttorneyBySlug,
  getAttorneysForPractice,
} from "@/data/attorneys";
import { useConsultationStore } from "@/store/consultation";
import {
  DEMO_TIMEZONE,
  formatDateISO,
  generateTimeSlots,
  isPastDate,
  isWeekend,
} from "@/lib/availability";

const STEPS = [
  { id: 1, label: "Practice Area" },
  { id: 2, label: "Professional" },
  { id: 3, label: "Format" },
  { id: 4, label: "Date & Time" },
  { id: 5, label: "Details" },
  { id: 6, label: "Review" },
];

export function ConsultationBookingClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    practiceSlug,
    attorneySlug,
    format,
    dateISO,
    timeSlot,
    durationMinutes,
    visitorName,
    visitorEmail,
    topicNote,
    setPracticeSlug,
    setAttorneySlug,
    setFormat,
    setDateISO,
    setTimeSlot,
    setDetails,
    generatePreviewReference,
  } = useConsultationStore();

  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);

  // Calendar month state
  const today = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  // Sync URL query params on mount
  useEffect(() => {
    const p = searchParams.get("practice");
    const a = searchParams.get("attorney");
    if (p && getPracticeBySlug(p)) {
      setPracticeSlug(p);
    }
    if (a && (a === "any" || getAttorneyBySlug(a))) {
      setAttorneySlug(a);
    }
  }, [searchParams, setPracticeSlug, setAttorneySlug]);

  const selectedPractice = practiceSlug
    ? getPracticeBySlug(practiceSlug)
    : undefined;
  const compatibleAttorneys = practiceSlug
    ? getAttorneysForPractice(practiceSlug)
    : ATTORNEYS;
  const selectedAttorney =
    attorneySlug && attorneySlug !== "any"
      ? getAttorneyBySlug(attorneySlug)
      : undefined;

  const timeSlots = useMemo(() => {
    if (!dateISO) return [];
    return generateTimeSlots(dateISO, attorneySlug, durationMinutes);
  }, [dateISO, attorneySlug, durationMinutes]);

  // Calendar days for current viewMonth
  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstDay.getDay(); // 0=Sun
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (string | null)[] = [];
    for (let i = 0; i < startWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(formatDateISO(new Date(viewYear, viewMonth, d)));
    }
    return cells;
  }, [viewYear, viewMonth]);

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric" }
  );

  const handleNext = () => {
    setError(null);
    if (step === 1 && !practiceSlug) {
      setError("Please select a practice area to continue.");
      return;
    }
    if (step === 2 && !attorneySlug) {
      setError("Please select a professional or choose Any Available.");
      return;
    }
    if (step === 4 && (!dateISO || !timeSlot)) {
      setError("Please select an available date and time slot.");
      return;
    }
    if (step < 6) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setError(null);
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCompletePreview = () => {
    generatePreviewReference();
    router.push("/consultation-confirmation");
  };

  const fillSampleDetails = () => {
    setDetails({
      visitorName: "Jordan Ellis",
      visitorEmail: "jordan.ellis@example.com",
      topicNote: "General overview of commercial agreement structure.",
    });
  };

  return (
    <div className="space-y-8">
      {/* Progress Indicator */}
      <nav aria-label="Consultation Progress" className="bg-white p-4 rounded-sm border border-ink/10">
        <ol className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {STEPS.map((s) => {
            const isCurrent = step === s.id;
            const isDone = step > s.id;
            return (
              <li
                key={s.id}
                className={`flex items-center gap-2 px-3 py-2 rounded-sm text-xs font-medium transition-colors ${
                  isCurrent
                    ? "bg-onyx text-ivory"
                    : isDone
                    ? "bg-ivory text-bronze-dark"
                    : "text-muted"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                    isCurrent
                      ? "bg-bronze text-white"
                      : isDone
                      ? "bg-bronze/20 text-bronze-dark"
                      : "bg-ink/10 text-muted"
                  }`}
                >
                  {isDone ? <Check className="w-3 h-3" /> : s.id}
                </span>
                <span className="truncate">{s.label}</span>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Interactive Steps */}
        <div className="lg:col-span-8 bg-white p-6 md:p-10 rounded-sm border border-ink/10 space-y-8">
          {error && (
            <div
              role="alert"
              className="p-4 bg-bronze/10 border border-bronze text-sm text-ink rounded-sm"
            >
              {error}
            </div>
          )}

          {/* Step 1: Practice Area */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <p className="editorial-label text-bronze-dark mb-2">STEP 01</p>
                <h2 className="font-serif text-3xl text-ink">
                  Select a practice area
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PRACTICE_AREAS.map((p) => {
                  const selected = practiceSlug === p.slug;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPracticeSlug(p.slug);
                        setError(null);
                      }}
                      className={`text-left rounded-sm border overflow-hidden transition-all flex flex-col ${
                        selected
                          ? "border-bronze ring-2 ring-bronze/30 bg-ivory/60"
                          : "border-ink/10 hover:border-bronze/50 bg-white"
                      }`}
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-espresso">
                        <img
                          src={p.image}
                          alt={p.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-serif text-lg text-ink">
                            {p.title}
                          </h3>
                          <span className="text-[11px] text-bronze-dark font-medium shrink-0">
                            {p.consultationDuration}m
                          </span>
                        </div>
                        <p className="text-xs text-muted line-clamp-2">
                          {p.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Choose a Professional */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <p className="editorial-label text-bronze-dark mb-2">STEP 02</p>
                <h2 className="font-serif text-3xl text-ink">
                  Choose a professional
                </h2>
                <p className="text-sm text-muted mt-1">
                  Showing illustrative profiles aligned with{" "}
                  {selectedPractice ? selectedPractice.title : "your selection"}.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setAttorneySlug("any");
                  setError(null);
                }}
                className={`w-full p-5 rounded-sm border text-left flex items-center justify-between gap-4 transition-all ${
                  attorneySlug === "any"
                    ? "border-bronze ring-2 ring-bronze/30 bg-ivory/60"
                    : "border-ink/10 hover:border-bronze/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-onyx text-ivory flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-serif text-lg text-ink">
                      Any Available Professional
                    </p>
                    <p className="text-xs text-muted">
                      View combined illustrative availability
                    </p>
                  </div>
                </div>
                {attorneySlug === "any" && (
                  <Check className="w-5 h-5 text-bronze-dark shrink-0" />
                )}
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {compatibleAttorneys.map((att) => {
                  const selected = attorneySlug === att.slug;
                  return (
                    <button
                      key={att.id}
                      type="button"
                      onClick={() => {
                        setAttorneySlug(att.slug);
                        setError(null);
                      }}
                      className={`p-4 rounded-sm border text-left flex items-center gap-4 transition-all ${
                        selected
                          ? "border-bronze ring-2 ring-bronze/30 bg-ivory/60"
                          : "border-ink/10 hover:border-bronze/50"
                      }`}
                    >
                      <img
                        src={att.image}
                        alt={att.imageAlt}
                        className="w-16 h-20 object-cover object-top rounded-sm bg-espresso shrink-0"
                      />
                      <div>
                        <p className="font-serif text-lg text-ink">
                          {att.name}
                        </p>
                        <p className="text-xs text-muted mt-0.5">
                          {att.practiceFocus}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Consultation Format */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <p className="editorial-label text-bronze-dark mb-2">STEP 03</p>
                <h2 className="font-serif text-3xl text-ink">
                  Select consultation format
                </h2>
                <p className="text-sm text-muted mt-1">
                  These options are interface demonstrations only; no video
                  meeting link or physical office appointment is created.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormat("online")}
                  className={`p-6 rounded-sm border text-left space-y-3 transition-all ${
                    format === "online"
                      ? "border-bronze ring-2 ring-bronze/30 bg-ivory/60"
                      : "border-ink/10 hover:border-bronze/50"
                  }`}
                >
                  <Video className="w-6 h-6 text-bronze-dark" />
                  <div>
                    <h3 className="font-serif text-xl text-ink">
                      Online Consultation
                    </h3>
                    <p className="text-xs text-muted mt-1 leading-relaxed">
                      Demonstrates a remote video consultation selection.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormat("in-person")}
                  className={`p-6 rounded-sm border text-left space-y-3 transition-all ${
                    format === "in-person"
                      ? "border-bronze ring-2 ring-bronze/30 bg-ivory/60"
                      : "border-ink/10 hover:border-bronze/50"
                  }`}
                >
                  <Building2 className="w-6 h-6 text-bronze-dark" />
                  <div>
                    <h3 className="font-serif text-xl text-ink">
                      In-Person Consultation Preview
                    </h3>
                    <p className="text-xs text-muted mt-1 leading-relaxed">
                      Demonstrates an in-office meeting selection.
                    </p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Date & Time */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <p className="editorial-label text-bronze-dark mb-2">STEP 04</p>
                <h2 className="font-serif text-3xl text-ink">
                  Select date and time
                </h2>
                <p className="text-xs text-muted mt-1">
                  Simulated availability · {DEMO_TIMEZONE} · {durationMinutes}{" "}
                  minutes
                </p>
              </div>

              {/* Calendar */}
              <div className="border border-ink/10 rounded-sm p-5 bg-ivory/50">
                <div className="flex items-center justify-between mb-4">
                  <button
                    type="button"
                    onClick={() => {
                      if (viewMonth === 0) {
                        setViewMonth(11);
                        setViewYear(viewYear - 1);
                      } else {
                        setViewMonth(viewMonth - 1);
                      }
                    }}
                    aria-label="Previous month"
                    className="p-2 hover:bg-white rounded-full transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-serif text-lg text-ink">
                    {monthLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (viewMonth === 11) {
                        setViewMonth(0);
                        setViewYear(viewYear + 1);
                      } else {
                        setViewMonth(viewMonth + 1);
                      }
                    }}
                    aria-label="Next month"
                    className="p-2 hover:bg-white rounded-full transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-muted mb-2">
                  <span>Sun</span>
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((iso, idx) => {
                    if (!iso) return <div key={`empty-${idx}`} />;
                    const disabled = isPastDate(iso) || isWeekend(iso);
                    const selected = dateISO === iso;
                    const dayNum = Number(iso.split("-")[2]);
                    return (
                      <button
                        key={iso}
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          setDateISO(iso);
                          setError(null);
                        }}
                        className={`py-2.5 rounded-sm text-sm transition-colors ${
                          selected
                            ? "bg-bronze text-white font-medium"
                            : disabled
                            ? "text-muted/40 cursor-not-allowed"
                            : "bg-white hover:bg-champagne/40 text-ink"
                        }`}
                      >
                        {dayNum}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              {dateISO && (
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-ink flex items-center gap-2">
                    <Clock className="w-4 h-4 text-bronze-dark" />
                    <span>Available times for {dateISO}</span>
                  </h3>
                  {timeSlots.length === 0 ? (
                    <p className="text-sm text-muted">
                      No slots available on this date. Please select a weekday.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => {
                            setTimeSlot(slot.time);
                            setError(null);
                          }}
                          className={`py-2.5 px-3 rounded-sm text-xs font-medium border transition-colors ${
                            timeSlot === slot.time
                              ? "bg-onyx text-ivory border-onyx"
                              : !slot.available
                              ? "bg-ivory text-muted/40 border-ink/5 line-through cursor-not-allowed"
                              : "bg-white text-ink border-ink/15 hover:border-bronze"
                          }`}
                        >
                          {slot.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Step 5: Basic Details */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="editorial-label text-bronze-dark mb-2">
                    STEP 05
                  </p>
                  <h2 className="font-serif text-3xl text-ink">
                    Basic details (Optional)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={fillSampleDetails}
                  className="text-xs font-medium text-bronze-dark underline underline-offset-4 hover:text-ink self-start"
                >
                  Use Sample Details
                </button>
              </div>

              <div className="p-4 bg-ivory border-l-2 border-bronze flex items-start gap-3 text-xs text-ink leading-relaxed">
                <ShieldAlert className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                <p>
                  Do not provide confidential or sensitive legal information.
                  This consultation interface is a portfolio demonstration; no
                  data is transmitted or stored in localStorage.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="visitor-name"
                    className="block text-xs font-medium uppercase tracking-wider text-muted mb-2"
                  >
                    Name (Optional)
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setDetails({ visitorName: e.target.value })}
                    placeholder="e.g. Jordan Ellis"
                    className="w-full bg-ivory border border-ink/15 rounded-sm px-4 py-3 text-sm text-ink focus:outline-none focus:border-bronze"
                  />
                </div>
                <div>
                  <label
                    htmlFor="visitor-email"
                    className="block text-xs font-medium uppercase tracking-wider text-muted mb-2"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="visitor-email"
                    type="email"
                    value={visitorEmail}
                    onChange={(e) =>
                      setDetails({ visitorEmail: e.target.value })
                    }
                    placeholder="e.g. jordan.ellis@example.com"
                    className="w-full bg-ivory border border-ink/15 rounded-sm px-4 py-3 text-sm text-ink focus:outline-none focus:border-bronze"
                  />
                </div>
                <div>
                  <label
                    htmlFor="topic-note"
                    className="block text-xs font-medium uppercase tracking-wider text-muted mb-2"
                  >
                    General Topic (Optional, Non-Confidential)
                  </label>
                  <textarea
                    id="topic-note"
                    rows={3}
                    value={topicNote}
                    onChange={(e) => setDetails({ topicNote: e.target.value })}
                    placeholder="Brief, non-confidential topic summary..."
                    className="w-full bg-ivory border border-ink/15 rounded-sm px-4 py-3 text-sm text-ink focus:outline-none focus:border-bronze"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Review */}
          {step === 6 && (
            <div className="space-y-6">
              <div>
                <p className="editorial-label text-bronze-dark mb-2">STEP 06</p>
                <h2 className="font-serif text-3xl text-ink">
                  Review consultation
                </h2>
                <p className="text-sm text-muted mt-1">
                  No actual appointment is reserved and no lawyer-client
                  relationship is established.
                </p>
              </div>

              <div className="divide-y divide-ink/10 border-y border-ink/10 text-sm">
                <div className="py-4 flex justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted uppercase">Practice Area</p>
                    <p className="font-medium text-ink mt-0.5">
                      {selectedPractice?.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-bronze-dark underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="py-4 flex justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted uppercase">Professional</p>
                    <p className="font-medium text-ink mt-0.5">
                      {attorneySlug === "any"
                        ? "Any Available Professional"
                        : selectedAttorney?.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs text-bronze-dark underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="py-4 flex justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted uppercase">Format</p>
                    <p className="font-medium text-ink mt-0.5 capitalize">
                      {format === "online"
                        ? "Online Consultation"
                        : "In-Person Consultation Preview"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs text-bronze-dark underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="py-4 flex justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted uppercase">
                      Date, Time &amp; Duration
                    </p>
                    <p className="font-medium text-ink mt-0.5">
                      {dateISO} at {timeSlot} ({durationMinutes} min)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="text-xs text-bronze-dark underline"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step Navigation Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-ink/10">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-bronze-dark transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 6 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 bg-onyx hover:bg-espresso text-ivory px-7 py-3 rounded-full text-sm font-medium transition-colors"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCompletePreview}
                className="inline-flex items-center gap-2 bg-bronze hover:bg-bronze-dark text-white px-7 py-3 rounded-full text-sm font-medium transition-colors"
              >
                <span>Preview Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Sticky Dark Appointment Summary */}
        <aside className="lg:col-span-4 bg-espresso text-ivory p-8 rounded-sm lg:sticky lg:top-28 space-y-6">
          <div className="flex items-center gap-2 text-champagne">
            <CalendarIcon className="w-4 h-4" />
            <span className="editorial-label">CONSULTATION SUMMARY</span>
          </div>

          <dl className="space-y-4 text-sm border-t border-white/15 pt-5">
            <div>
              <dt className="text-xs text-ivory/60">Practice Area</dt>
              <dd className="text-white font-medium mt-0.5">
                {selectedPractice ? selectedPractice.title : "Not selected"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ivory/60">Professional</dt>
              <dd className="text-white font-medium mt-0.5">
                {attorneySlug === "any"
                  ? "Any Available Professional"
                  : selectedAttorney
                  ? selectedAttorney.name
                  : "Not selected"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ivory/60">Format</dt>
              <dd className="text-white font-medium mt-0.5 capitalize">
                {format === "online" ? "Online" : "In-Person Preview"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ivory/60">Date &amp; Time</dt>
              <dd className="text-white font-medium mt-0.5">
                {dateISO && timeSlot
                  ? `${dateISO} · ${timeSlot}`
                  : "Not selected"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ivory/60">Duration</dt>
              <dd className="text-champagne font-medium mt-0.5">
                {durationMinutes} minutes
              </dd>
            </div>
          </dl>

          <p className="text-xs text-ivory/60 pt-4 border-t border-white/10 leading-relaxed">
            Illustrative booking interface. No real appointment is scheduled.
          </p>
        </aside>
      </div>
    </div>
  );
}
