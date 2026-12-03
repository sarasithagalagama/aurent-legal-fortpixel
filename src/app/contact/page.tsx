"use client";

import { useState } from "react";
import { ShieldAlert, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        label="CONTACT"
        title="General Enquiry"
        description="This contact interface is part of the Aurent Legal portfolio concept by FortPixel. It does not contact a real law firm."
        image="/images/office/reception.webp"
        imageAlt="Aurent Legal reception with dark stone and walnut paneling"
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl text-ink">
              About This Concept
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Aurent Legal is a self-initiated portfolio project designed and
              developed by FortPixel. No real office addresses, telephone
              numbers, or email addresses are published here.
            </p>
            <div className="p-5 bg-white border-l-2 border-bronze rounded-sm flex items-start gap-3 text-xs text-ink leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
              <p>
                Do not enter confidential legal case details, personal
                identification numbers, or sensitive information. Submissions
                are not transmitted to any external server.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-sm border border-ink/10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-bronze-dark mx-auto" />
                <h3 className="font-serif text-2xl text-ink">
                  Enquiry Preview Submitted
                </h3>
                <p className="text-sm text-muted max-w-md mx-auto">
                  This is a local demonstration only. No message was sent and no
                  data was stored.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-medium text-bronze-dark underline underline-offset-4"
                >
                  Reset Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-muted mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full bg-ivory border border-ink/15 rounded-sm px-4 py-3 text-sm text-ink focus:outline-none focus:border-bronze"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-muted mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full bg-ivory border border-ink/15 rounded-sm px-4 py-3 text-sm text-ink focus:outline-none focus:border-bronze"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium uppercase tracking-wider text-muted mb-2"
                  >
                    General Message (Non-Confidential)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="General enquiry..."
                    className="w-full bg-ivory border border-ink/15 rounded-sm px-4 py-3 text-sm text-ink focus:outline-none focus:border-bronze"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-onyx hover:bg-espresso text-ivory px-7 py-3.5 rounded-full text-sm font-medium transition-colors"
                >
                  Preview Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
