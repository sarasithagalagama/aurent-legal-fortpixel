import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PRINCIPLES = [
  {
    title: "Our Perspective",
    description: "Understanding the broader context behind every matter.",
  },
  {
    title: "Our Approach",
    description: "Thoughtful analysis and clear communication.",
  },
  {
    title: "Our Values",
    description: "Professionalism, discretion and individual attention.",
  },
];

export function FirmIntroduction() {
  return (
    <section className="bg-ivory text-ink py-20 lg:py-28">
      <div className="container-aurent">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="editorial-label text-bronze-dark">
              THE AURENT APPROACH
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1.1] text-ink">
              Expert perspective.
              <br />
              Personal commitment.
            </h2>
            <p className="text-base md:text-lg text-muted leading-relaxed">
              Every legal matter begins with understanding. Our approach brings
              together careful analysis, clear communication and thoughtful
              strategic perspective.
            </p>
            <div className="pt-2">
              <Link
                href="/our-approach"
                className="inline-flex items-center gap-2.5 bg-onyx hover:bg-espresso text-ivory px-7 py-3.5 rounded-full text-sm font-medium transition-colors"
              >
                <span>Discover Our Approach</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Layered Editorial Composition */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch">
            {/* Principles Column */}
            <div className="sm:col-span-7 flex flex-col justify-between gap-4">
              {PRINCIPLES.map((item, idx) => (
                <div
                  key={item.title}
                  className={`p-6 rounded-sm transition-colors ${
                    idx === 0
                      ? "bg-bronze text-white"
                      : "bg-white text-ink border border-ink/10"
                  }`}
                >
                  <h3
                    className={`font-serif text-xl mb-1.5 ${
                      idx === 0 ? "text-white" : "text-ink"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      idx === 0 ? "text-ivory/90" : "text-muted"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Portrait Column */}
            <div className="sm:col-span-5 relative rounded-sm overflow-hidden bg-espresso min-h-[360px]">
              <img
                src="/images/attorneys/alexander-reed.webp"
                alt="Portrait of Alexander Reed, Corporate and Commercial Advisory"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-onyx/90 via-onyx/50 to-transparent text-white">
                <p className="font-serif text-lg">Alexander Reed</p>
                <p className="text-xs text-champagne">
                  Corporate &amp; Commercial Advisory
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
