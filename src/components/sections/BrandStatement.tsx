const STATEMENT_PILLARS = [
  {
    title: "Clarity.",
    detail: "Distilling complex frameworks into structured, understandable options.",
  },
  {
    title: "Discretion.",
    detail: "A composed, confidential environment for sensitive decisions.",
  },
  {
    title: "Precision.",
    detail: "Careful attention to language, timelines, and commercial context.",
  },
  {
    title: "Perspective.",
    detail: "Balancing immediate priorities with long-term strategic alignment.",
  },
];

export function BrandStatement() {
  return (
    <section className="relative bg-onyx text-white py-24 lg:py-32 overflow-hidden">
      <img
        src="/images/campaigns/brand-statement-library.webp"
        alt="Historic dark walnut law library and conference room with warm architectural lighting"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-onyx/85 via-onyx/75 to-onyx/95"
        aria-hidden="true"
      />

      <div className="relative z-10 container-aurent">
        <div className="max-w-3xl mb-16">
          <h2 className="font-serif text-[clamp(2.5rem,4vw,3.75rem)] leading-[1.08] text-white mb-5">
            The right perspective
            <br />
            changes everything.
          </h2>
          <p className="text-base md:text-lg text-ivory/85 leading-relaxed max-w-xl">
            Thoughtful legal strategy begins with clarity, understanding and
            attention to detail.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/15 pt-10">
          {STATEMENT_PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-3">
              <div className="w-8 h-[1px] bg-bronze" aria-hidden="true" />
              <h3 className="font-serif text-2xl text-champagne">
                {pillar.title}
              </h3>
              <p className="text-sm text-ivory/80 leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
