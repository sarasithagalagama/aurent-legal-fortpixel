"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section className="relative bg-onyx text-white overflow-hidden">
      {/* Desktop Hero (lg and up) */}
      <div className="hidden lg:block relative min-h-[740px] max-h-[860px] h-[92vh]">
        {/* Background Photography */}
        <img
          src="/images/hero/hero-desktop.webp"
          alt="Distinguished attorney standing in a historic architectural hall with dark stone columns and warm bronze lighting"
          className="absolute inset-0 w-full h-full object-cover object-right-top"
          fetchPriority="high"
        />
        {/* Localized dark gradient behind left typography & top nav */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-onyx/95 via-onyx/70 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-onyx/80 to-transparent"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-10 container-aurent h-full flex flex-col justify-between pt-32 pb-12">
          <div className="max-w-2xl my-auto">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="editorial-label text-champagne mb-5"
            >
              LAW. STRATEGY. PERSPECTIVE.
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-serif text-[clamp(3.25rem,5.4vw,5.25rem)] leading-[1.04] tracking-tight text-white mb-6"
            >
              Clarity in complexity.
              <br />
              Confidence in
              <br />
              every decision.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base xl:text-lg text-ivory/90 max-w-lg leading-relaxed mb-8"
            >
              A considered approach to legal advisory, built around
              understanding, precision and your objectives.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <Link
                href="/consultation"
                className="inline-flex items-center gap-2.5 bg-bronze hover:bg-bronze-dark text-white px-7 py-3.5 rounded-full text-sm font-medium transition-colors"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/practice-areas"
                className="inline-flex items-center gap-2 border border-champagne/40 hover:border-champagne text-ivory px-6 py-3.5 rounded-full text-sm font-medium transition-colors"
              >
                Explore Our Practice Areas
              </Link>
            </motion.div>

            {/* Three understated brand principles */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs tracking-wider uppercase text-champagne/90 border-t border-white/15 pt-5 max-w-xl">
              <span>Strategic Perspective.</span>
              <span>Individual Attention.</span>
              <span>Clear Communication.</span>
            </div>
          </div>

          {/* Floating Information Card (lower-right) */}
          <div className="flex justify-end">
            <Link
              href="/consultation"
              className="group bg-ivory text-ink p-5 rounded-sm shadow-2xl max-w-xs w-full flex items-center justify-between gap-4 border-l-2 border-bronze hover:bg-white transition-colors"
            >
              <div>
                <p className="font-serif text-base text-ink leading-snug">
                  A conversation is the first step.
                </p>
                <p className="text-xs text-muted mt-1">
                  Explore your consultation options.
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-onyx text-ivory flex items-center justify-center shrink-0 group-hover:bg-bronze transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Hero (below lg) */}
      <div className="lg:hidden relative">
        <div className="relative aspect-[3/4] w-full max-h-[540px] overflow-hidden">
          <img
            src="/images/hero/hero-mobile.webp"
            alt="Attorney in tailored charcoal suit inside a dark stone and walnut architectural hall"
            className="w-full h-full object-cover object-top"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/50 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="container-aurent -mt-24 relative z-10 pb-12">
          <p className="editorial-label text-champagne mb-3">
            LAW. STRATEGY. PERSPECTIVE.
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-white mb-4">
            Clarity in complexity. Confidence in every decision.
          </h1>
          <p className="text-sm sm:text-base text-ivory/85 leading-relaxed mb-6">
            A considered approach to legal advisory, built around understanding,
            precision and your objectives.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/consultation"
              className="inline-flex items-center justify-center gap-2 bg-bronze text-white px-6 py-3.5 rounded-full text-sm font-medium"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/practice-areas"
              className="inline-flex items-center justify-center border border-champagne/40 text-ivory px-6 py-3.5 rounded-full text-sm font-medium"
            >
              Explore Our Practice Areas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
