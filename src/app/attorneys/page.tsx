import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AttorneyDirectoryClient } from "@/components/attorneys/AttorneyDirectoryClient";

export const metadata: Metadata = {
  title: "Our Attorneys",
  description:
    "Meet the illustrative professional profiles behind Aurent Legal's advisory practice areas.",
};

export default function AttorneysPage() {
  return (
    <>
      <PageHero
        label="THE PEOPLE BEHIND AURENT"
        title="Considered minds. Individual perspectives."
        description="Illustrative professional profiles representing Aurent Legal's core advisory areas."
      />
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent">
          <AttorneyDirectoryClient />
        </div>
      </section>
    </>
  );
}
