import type { Metadata } from "next";
import { Bento, CTA, PageHeader, Process, ServicesList } from "@/components/Sections";
import { Reveal, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Services" };

const faqs = [
  {
    q: "Can you work with our existing website and codebase?",
    a: "Yes. I'm used to inheriting large, older codebases — PHP, JavaScript, ASP.NET — and improving them safely while they stay live.",
  },
  {
    q: "Do you handle both the website and social media?",
    a: "That's the point of the role. One person keeps the website, visuals, content and social channels consistent.",
  },
  {
    q: "How do you measure success?",
    a: "Page speed, search rankings, traffic, engagement and leads, tracked in Google Analytics and the social platforms' own analytics and reported regularly.",
  },
];

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything your digital presence needs."
        text="Development, design, content, social and video, handled by one person and kept on-brand from start to finish."
        variant="panels"
      />
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <ServicesList />
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading eyebrow="At a glance" title="Built for the whole job." />
        <Bento />
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading eyebrow="Process" title="From brief to launch and beyond." />
        <Process />
      </section>
      <section className="mx-auto max-w-4xl px-5 py-24 md:px-8">
        <SectionHeading eyebrow="FAQ" title="Good questions." align="center" />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06}>
              <details className="group glass rounded-2xl p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold">
                  {f.q}
                  <span className="text-2xl text-accent transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-mute">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
