import type { Metadata } from "next";
import { CTA, PageHeader, Stats } from "@/components/Sections";
import SkillBars from "@/components/SkillBars";
import { Reveal, SectionHeading, SplitText, TiltCard } from "@/components/ui";
import { education, site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

const values = [
  { t: "Craft over clutter", d: "Every pixel, line of code and caption has a job. If it doesn't, it goes." },
  { t: "Speed is a feature", d: "Fast pages rank higher, convert better and feel premium." },
  { t: "Own the outcome", d: "I don't just ship tickets — I care whether the site actually grows the business." },
  { t: "Always learning", d: "New frameworks, new tools, new formats. Curiosity is the job." },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About me"
        title="Engineer by training. Designer by obsession."
        text={`I'm ${site.name}, based in ${site.location}. I've spent 4+ years building software that real businesses run on — and I love making it look and feel as good as it works.`}
        variant="glass"
      />

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:grid-cols-12 md:px-8">
        <Reveal className="md:col-span-5">
          <TiltCard className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-ink-3 via-ink-3 to-brand/25">
            <div className="grid-bg absolute inset-0" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-display text-[9rem] font-bold tracking-tighter text-paper/90">AB</span>
            </div>
            <div className="glass absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl px-5 py-4">
              <div>
                <p className="font-display font-bold">{site.name}</p>
                <p className="text-xs text-mute">{site.role}</p>
              </div>
              <span className="h-3 w-3 animate-pulse rounded-full bg-brand" />
            </div>
          </TiltCard>
        </Reveal>

        <div className="md:col-span-7">
          <SplitText
            text="I turn business goals into websites, visuals and stories that work."
            className="font-display text-3xl font-bold leading-tight md:text-5xl"
          />
          <Reveal delay={0.15}>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-paper/75">
              <p>
                My career started in full-stack development and grew through enterprise engineering — designing 500+
                REST APIs, securing platforms with JWT and OAuth 2.0, and modernising a legacy ERP into a React
                front-end. I&apos;ve worked directly with CEOs and CFOs, which taught me to think about outcomes, not
                just output.
              </p>
              <p>
                Along the way I fell in love with the part users actually see: layout, typography, motion and content.
                Today I combine both — I can build the site in Next.js or PHP, design the landing page, write and
                publish the content, and cut the reel that promotes it.
              </p>
              <p>
                I work with React, Next.js, Tailwind, PHP and TypeScript on the web, and with Figma, Canva and video
                editing tools on the creative side.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 text-sm">
              {[
                ["Based in", site.location],
                ["Experience", "4+ years"],
                ["Focus", "Web · Design · Content"],
                ["Status", "Available"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-xs uppercase tracking-[0.2em] text-mute">{k}</dt>
                  <dd className="mt-1 text-paper">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <Stats />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading eyebrow="Toolkit" title="Skills across code, design & growth." />
        <SkillBars />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading eyebrow="Values" title="How I like to work." />
        <div className="grid gap-4 md:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.08}>
              <TiltCard className="glass h-full rounded-3xl p-8">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl font-bold">{v.t}</h3>
                <p className="mt-3 text-mute">{v.d}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading eyebrow="Education" title="Learning never stops." />
        <div className="border-t border-line">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08}>
              <div className="grid gap-2 border-b border-line py-8 md:grid-cols-12 md:items-center">
                <span className="font-mono text-sm text-mute md:col-span-3">{e.period}</span>
                <h3 className="font-display text-2xl font-bold md:col-span-5">{e.title}</h3>
                <p className="text-mute md:col-span-4">{e.place}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
