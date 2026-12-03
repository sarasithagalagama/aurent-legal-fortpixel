import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PracticeDirectoryClient } from "@/components/practices/PracticeDirectoryClient";

export const metadata: Metadata = {
  title: "Practice Areas",
  description:
    "Explore Aurent Legal's eight illustrative practice areas across corporate, commercial, disputes, property, and private client advisory.",
};

export default function PracticeAreasPage() {
  return (
    <>
      <PageHero
        label="OUR PRACTICE"
        title="Guidance across complex legal matters."
        description="Explore our illustrative practice areas. Each overview outlines general considerations, common topics, and associated professional profiles."
      />
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent">
          <PracticeDirectoryClient />
        </div>
      </section>
    </>
  );
}
