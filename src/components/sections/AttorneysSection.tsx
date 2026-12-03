import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ATTORNEYS } from "@/data/attorneys";

export function AttorneysSection() {
  return (
    <section className="bg-ivory text-ink py-20 lg:py-28">
      <div className="container-aurent">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="editorial-label text-bronze-dark">
              THE PEOPLE BEHIND AURENT
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1.1] text-ink">
              Considered minds.
              <br />
              Individual perspectives.
            </h2>
          </div>
          <Link
            href="/attorneys"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-bronze-dark transition-colors self-start md:self-auto"
          >
            <span>Meet All Attorneys</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ATTORNEYS.map((attorney) => (
            <div key={attorney.id} className="group flex flex-col">
              <Link
                href={`/attorneys/${attorney.slug}`}
                className="relative aspect-[4/5] rounded-sm overflow-hidden bg-espresso mb-5 block"
              >
                <img
                  src={attorney.image}
                  alt={attorney.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <h3 className="font-serif text-2xl text-ink">
                <Link
                  href={`/attorneys/${attorney.slug}`}
                  className="hover:text-bronze-dark transition-colors"
                >
                  {attorney.name}
                </Link>
              </h3>
              <p className="text-sm text-muted mt-1 mb-4">
                {attorney.practiceFocus}
              </p>
              <div className="mt-auto flex items-center gap-4 text-xs font-medium uppercase tracking-wider">
                <Link
                  href={`/attorneys/${attorney.slug}`}
                  className="text-ink hover:text-bronze-dark transition-colors"
                >
                  View Profile
                </Link>
                <span className="text-ink/20">|</span>
                <Link
                  href={`/consultation?attorney=${attorney.slug}`}
                  className="text-bronze-dark hover:text-ink transition-colors"
                >
                  Consult
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
