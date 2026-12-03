import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore illustrative advisory considerations across six core industries at Aurent Legal.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="SECTORS"
        title="Perspective shaped by industry context."
        description="Illustrative sector overviews outlining common contractual, governance, and dispute considerations."
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.id}
              href={`/industries/${industry.slug}`}
              className="group bg-white rounded-sm overflow-hidden border border-ink/10 hover:border-bronze/50 flex flex-col transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden bg-espresso">
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl text-ink group-hover:text-bronze-dark transition-colors">
                    {industry.title}
                  </h2>
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    {industry.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-ink/10 text-xs font-medium text-ink">
                  <span>Explore Sector</span>
                  <ArrowUpRight className="w-4 h-4 text-bronze-dark" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
