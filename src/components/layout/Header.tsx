"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { AurentLogo } from "@/components/brand/AurentLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/attorneys", label: "Our Attorneys" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 560);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const useTransparentHeroHeader = isHome && !scrolled;

  return (
    <>
      <header
        className={`w-full z-40 transition-colors duration-300 ${
          isHome
            ? scrolled
              ? "fixed top-0 left-0 bg-ivory/95 backdrop-blur-md border-b border-ink/10 shadow-sm"
              : "relative lg:absolute lg:top-0 lg:left-0 bg-onyx lg:bg-transparent border-b border-white/10 lg:border-b-0"
            : "sticky top-0 left-0 bg-ivory/95 backdrop-blur-md border-b border-ink/10"
        }`}
      >
        <div className="container-aurent h-20 flex items-center justify-between gap-4">
          {/* Left: Wordmark */}
          <AurentLogo
            variant={useTransparentHeroHeader ? "light" : "dark"}
            className="shrink-0"
          />

          {/* Center: Desktop Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full transition-colors ${
              useTransparentHeroHeader
                ? "bg-ivory/95 text-ink shadow-lg"
                : "bg-white/80 text-ink border border-ink/10"
            }`}
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    active
                      ? "bg-onyx text-ivory"
                      : "text-ink/80 hover:text-ink hover:bg-ivory"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop Consultation CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/consultation"
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full transition-colors ${
                useTransparentHeroHeader
                  ? "bg-bronze text-white hover:bg-bronze-dark"
                  : "bg-onyx text-ivory hover:bg-espresso"
              }`}
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/consultation"
              className={`px-3.5 py-2 text-xs font-medium rounded-full transition-colors ${
                useTransparentHeroHeader
                  ? "bg-bronze text-white"
                  : "bg-onyx text-ivory"
              }`}
            >
              Consult
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`p-2 rounded-full transition-colors ${
                useTransparentHeroHeader
                  ? "text-white hover:bg-white/10"
                  : "text-ink hover:bg-ink/5"
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-onyx text-ivory flex flex-col justify-between p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between">
            <AurentLogo variant="light" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 text-ivory hover:text-champagne transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="my-10 flex flex-col gap-4" aria-label="Mobile Menu">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-serif text-3xl py-2 border-b border-white/10 transition-colors ${
                    active ? "text-bronze" : "text-ivory hover:text-champagne"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/our-approach"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-2xl py-2 border-b border-white/10 text-champagne/80 hover:text-champagne"
            >
              Our Approach
            </Link>
            <Link
              href="/industries"
              onClick={() => setMobileOpen(false)}
              className="font-serif text-2xl py-2 border-b border-white/10 text-champagne/80 hover:text-champagne"
            >
              Industries
            </Link>
          </nav>

          <div className="space-y-4">
            <Link
              href="/consultation"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-bronze text-white py-3.5 px-6 rounded-full text-sm font-medium hover:bg-bronze-dark transition-colors"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-xs text-ivory/60 text-center">
              An independent legal services website concept by FortPixel.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
