import Link from "next/link";
import { AurentLogo } from "@/components/brand/AurentLogo";

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory pt-20 pb-10 border-t border-white/10">
      <div className="container-aurent">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <AurentLogo variant="light" />
            <p className="text-sm text-ivory/80 leading-relaxed max-w-sm">
              Clarity in complexity. Confidence in every decision. A considered
              approach to legal advisory, built around understanding, precision,
              and your objectives.
            </p>
            <p className="text-xs text-champagne/80 leading-relaxed max-w-sm">
              An independent legal services website concept by FortPixel. This
              website does not provide legal advice or legal representation.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="editorial-label text-champagne">Advisory</h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link href="/practice-areas" className="hover:text-white transition-colors">
                  Practice Areas
                </Link>
              </li>
              <li>
                <Link href="/attorneys" className="hover:text-white transition-colors">
                  Our Attorneys
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-white transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/our-approach" className="hover:text-white transition-colors">
                  Our Approach
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="editorial-label text-champagne">Firm &amp; Perspectives</h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Aurent
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Legal Insights
                </Link>
              </li>
              <li>
                <Link href="/consultation" className="hover:text-white transition-colors">
                  Schedule Consultation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="editorial-label text-champagne">Information</h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Notice
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/legal-disclaimer" className="hover:text-white transition-colors">
                  Legal Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="py-10 border-b border-white/10 overflow-hidden select-none">
          <p
            aria-hidden="true"
            className="font-serif text-[14vw] lg:text-[11vw] leading-[0.88] tracking-[0.06em] text-ivory/[0.08] text-center uppercase"
          >
            AURENT
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/70">
          <p>
            © {new Date().getFullYear()} Aurent Legal Concept. Portfolio
            demonstration only.
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://fortpixel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-champagne hover:text-white underline underline-offset-4 transition-colors"
            >
              FortPixel
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
