"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight, ArrowUpRight } from "lucide-react";
import { PRACTICE_AREAS } from "@/data/practices";

const CATEGORIES = [
  "All",
  "Corporate & Finance",
  "Disputes & Resolution",
  "Property & Private",
] as const;

export function PracticeDirectoryClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    return PRACTICE_AREAS.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-10">
      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-white p-4 rounded-sm border border-ink/10">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search practice areas..."
            aria-label="Search practice areas"
            className="w-full pl-10 pr-4 py-2.5 bg-ivory border border-ink/10 rounded-sm text-sm text-ink focus:outline-none focus:border-bronze"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                category === cat
                  ? "bg-onyx text-ivory"
                  : "bg-ivory text-ink hover:bg-champagne/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-sm border border-ink/10">
          <p className="font-serif text-2xl text-ink mb-2">
            No matching practice areas
          </p>
          <p className="text-sm text-muted">
            Try adjusting your search or category filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((practice) => (
            <div
              key={practice.id}
              className="group bg-white rounded-sm overflow-hidden border border-ink/10 flex flex-col"
            >
              <Link
                href={`/practice-areas/${practice.slug}`}
                className="relative aspect-[4/5] overflow-hidden bg-espresso block"
              >
                <img
                  src={practice.image}
                  alt={practice.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-onyx/90 via-onyx/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-champagne">
                    {practice.category}
                  </span>
                  <h2 className="font-serif text-2xl text-white mt-1">
                    {practice.title}
                  </h2>
                </div>
              </Link>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <p className="text-sm text-muted leading-relaxed">
                  {practice.summary}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-ink/10 text-xs font-medium">
                  <Link
                    href={`/practice-areas/${practice.slug}`}
                    className="inline-flex items-center gap-1.5 text-ink hover:text-bronze-dark transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/consultation?practice=${practice.slug}`}
                    className="inline-flex items-center gap-1.5 text-bronze-dark hover:text-ink transition-colors"
                  >
                    <span>Consult</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
