import type { Metadata } from "next";
import { CTA, PageHeader } from "@/components/Sections";
import WorkGrid from "@/components/WorkGrid";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title="Projects with real users and real impact."
        text="Websites, web apps and platforms I've designed, built or led — each with the problem, the approach and the result."
        variant="panels"
      />
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <WorkGrid />
      </section>
      <CTA />
    </>
  );
}
