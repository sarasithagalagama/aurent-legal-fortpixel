const STEPS = [
  {
    number: "01",
    title: "Initial Conversation",
    description:
      "Understand the nature of the matter and establish objectives.",
  },
  {
    number: "02",
    title: "Strategic Perspective",
    description:
      "Explore relevant considerations and possible next steps.",
  },
  {
    number: "03",
    title: "Clear Direction",
    description:
      "Discuss the appropriate approach and information needed to move forward.",
  },
];

export function OurApproachSection() {
  return (
    <section className="bg-onyx text-white py-20 lg:py-28">
      <div className="container-aurent">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-3">
              <p className="editorial-label text-champagne">OUR APPROACH</p>
              <h2 className="font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1.1] text-white">
                Your way forward,
                <br />
                with greater clarity.
              </h2>
            </div>

            <div className="space-y-8">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className="flex gap-6 items-start border-t border-white/15 pt-6"
                >
                  <span className="font-serif text-3xl text-bronze shrink-0">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-white mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-ivory/80 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-sm overflow-hidden bg-espresso">
              <img
                src="/images/office/conference-room.webp"
                alt="Dark walnut conference room with natural directional daylight"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
