import type { Metadata } from "next";
import { CTA, PageHeader } from "@/components/Sections";
import Studio from "@/components/Studio";

export const metadata: Metadata = {
  title: "Studio",
  description: "Design, content, social media and video — the creative side of my work.",
};

export default function StudioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Creative studio"
        title="Design, content & motion."
        text="The creative side: social creatives, podcast artwork, newsletters, brand systems and short-form video. Everything on this page was designed and coded by me."
        variant="liquid"
      />
      <Studio />
      <CTA />
    </>
  );
}
