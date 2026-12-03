import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-ivory py-28 lg:py-36">
      <div className="container-aurent max-w-xl text-center space-y-6">
        <p className="editorial-label text-bronze-dark">404 — PAGE NOT FOUND</p>
        <h1 className="font-serif text-4xl md:text-5xl text-ink">
          This page could not be located.
        </h1>
        <p className="text-base text-muted leading-relaxed">
          The requested page may have been moved or does not exist. Return to
          the homepage or explore our practice areas.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-onyx hover:bg-espresso text-ivory px-7 py-3.5 rounded-full text-sm font-medium transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/practice-areas"
            className="inline-flex items-center gap-2 border border-ink/20 hover:border-ink text-ink px-6 py-3.5 rounded-full text-sm font-medium transition-colors"
          >
            Explore Practice Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
