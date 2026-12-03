"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { ATTORNEYS } from "@/data/attorneys";
import { PRACTICE_AREAS } from "@/data/practices";

export function AttorneyDirectoryClient() {
  const [query, setQuery] = useState("");
  const [practiceSlug, setPracticeSlug] = useState<string>("all");

  const filtered = useMemo(() => {
    return ATTORNEYS.filter((a) => {
      const matchesPractice =
        practiceSlug === "all" || a.practiceSlugs.includes(practiceSlug);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.practiceFocus.toLowerCase().includes(q);
      return matchesPractice && matchesQuery;
    });
  }, [query, practiceSlug]);

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-white p-4 rounded-sm border border-ink/10">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search attorneys by name or focus..."
            aria-label="Search attorneys"
            className="w-full pl-10 pr-4 py-2.5 bg-ivory border border-ink/10 rounded-sm text-sm text-ink focus:outline-none focus:border-bronze"
          />
        </div>

        <select
          value={practiceSlug}
          onChange={(e) => setPracticeSlug(e.target.value)}
          aria-label="Filter by practice area"
          className="bg-ivory border border-ink/10 rounded-sm px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-bronze"
        >
          <option value="all">All Practice Areas</option>
          {PRACTICE_AREAS.map((p) => (
            <option key={p.id} value={p.slug}>
              {p.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map((attorney) => (
          <div
            key={attorney.id}
            className="group bg-white rounded-sm overflow-hidden border border-ink/10 flex flex-col"
          >
            <Link
              href={`/attorneys/${attorney.slug}`}
              className="relative aspect-[4/5] overflow-hidden bg-espresso block"
            >
              <img
                src={attorney.image}
                alt={attorney.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl text-ink">
                  <Link
                    href={`/attorneys/${attorney.slug}`}
                    className="hover:text-bronze-dark transition-colors"
                  >
                    {attorney.name}
                  </Link>
                </h2>
                <p className="text-sm text-muted mt-1">
                  {attorney.practiceFocus}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-ink/10 text-xs font-medium">
                <Link
                  href={`/attorneys/${attorney.slug}`}
                  className="text-ink hover:text-bronze-dark transition-colors"
                >
                  View Profile
                </Link>
                <Link
                  href={`/consultation?attorney=${attorney.slug}`}
                  className="inline-flex items-center gap-1 text-bronze-dark hover:text-ink transition-colors"
                >
                  <span>Consult</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-muted text-center pt-4">
        All attorney profiles are illustrative concept profiles created for this
        FortPixel portfolio demonstration.
      </p>
    </div>
  );
}
