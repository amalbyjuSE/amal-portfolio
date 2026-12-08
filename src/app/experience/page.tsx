import type { Metadata } from "next";
import { CTA, PageHeader } from "@/components/Sections";
import Timeline from "@/components/Timeline";
import { Button, Reveal } from "@/components/ui";
import { asset } from "@/lib";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Experience" };

export default function Experience() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="4+ years of shipping software people use."
        text="From full-stack trainee to senior engineer, working with live products, enterprise platforms and C-suite stakeholders."
        variant="glass"
      />
      <section className="mx-auto max-w-5xl px-5 py-12 md:px-8">
        <Timeline />
        <Reveal className="mt-16 flex justify-center">
          <Button href={asset(site.resume)} external>
            Download full CV
          </Button>
        </Reveal>
      </section>
      <CTA />
    </>
  );
}
