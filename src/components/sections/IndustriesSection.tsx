import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";

export function IndustriesSection() {
  return (
    <section className="bg-white text-ink py-20 lg:py-28 border-y border-ink/10">
      <div className="container-aurent">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="editorial-label text-bronze-dark">SECTORS</p>
            <h2 className="font-serif text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.1] text-ink">
              Perspective shaped by industry context.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Every sector carries its own commercial rhythms, regulatory
              considerations, and contractual norms. Explore illustrative
              advisory themes across six core industries.
            </p>
            <div className="pt-2">
              <Link
                href="/industries"
                className="text-sm font-medium text-ink underline underline-offset-4 hover:text-bronze-dark transition-colors"
              >
                View All Industries
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-ink/10 border-y border-ink/10">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.id}
                href={`/industries/${industry.slug}`}
                className="group py-5 flex items-center justify-between gap-4 hover:pl-2 transition-all"
              >
                <div>
                  <h3 className="font-serif text-xl md:text-2xl text-ink group-hover:text-bronze-dark transition-colors">
                    {industry.title}
                  </h3>
                  <p className="text-sm text-muted mt-1 line-clamp-1">
                    {industry.summary}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-bronze-dark shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
