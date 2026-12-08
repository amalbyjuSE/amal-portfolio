import Carousel3D from "@/components/Carousel3D";
import Hero from "@/components/Hero";
import Scene from "@/components/Scene";
import { Bento, CTA, Process, ServicesList, Stats } from "@/components/Sections";
import Toolkit from "@/components/Toolkit";
import { Button, Eyebrow, Reveal, SectionHeading, SplitText } from "@/components/ui";
import { experience } from "@/data/site";

const stack = [
  ["Next.js 15 & React 19", "App Router, server components, static export"],
  ["Tailwind CSS", "Design tokens, responsive layouts, dark UI"],
  ["PHP & JavaScript", "Maintaining and extending existing codebases"],
  ["Performance & SEO", "Core Web Vitals, metadata, accessibility"],
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="border-y border-line bg-ink-2/60 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-line px-5 md:grid-cols-4 md:divide-x md:px-8">
          {experience.map((e) => (
            <div key={e.company} className="px-2 py-6 md:px-6 md:first:pl-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{e.period}</p>
              <p className="mt-2 font-display text-base font-bold leading-tight md:text-lg">{e.company}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
        <Reveal>
          <Eyebrow>Introduction</Eyebrow>
        </Reveal>
        <SplitText
          text="I sit where engineering meets creativity. I build the website, design what goes on it and create the content that keeps people coming back."
          className="mt-6 max-w-5xl font-display text-3xl font-semibold leading-[1.15] tracking-tight md:text-5xl"
        />
        <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
          <Button href="/about" variant="ghost">
            More about me
          </Button>
        </Reveal>
        <div className="mt-20">
          <Stats />
        </div>
      </section>

      <Carousel3D />
      <div className="-mt-10 flex justify-center pb-20">
        <Button href="/work" variant="ghost">
          See all case studies
        </Button>
      </div>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-24 md:px-8 lg:grid-cols-2">
        <div className="order-2 h-[22rem] md:h-[30rem] lg:order-1">
          <Scene variant="laptop" className="h-full w-full" />
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Modern web stack"
            title="Built for speed, made to last."
            text="I build with the tools the modern web runs on, and I'm comfortable stepping into an existing PHP or JavaScript codebase and making it better."
          />
          <div className="-mt-4 divide-y divide-line border-y border-line">
            {stack.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06}>
                <div className="flex items-baseline justify-between gap-6 py-5">
                  <p className="font-display text-xl font-bold">{t}</p>
                  <p className="text-right text-sm text-mute">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading
          eyebrow="What I bring"
          title="One person. Your whole digital presence."
          text="Website development, UI/UX, content, social media, graphic design and video, handled end to end."
        />
        <Bento />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading
          eyebrow="Toolkit"
          title="The full toolkit behind a modern digital presence."
          text="Code, design, content and analytics, used together every day."
        />
        <Toolkit />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading eyebrow="Services" title="How I can help." />
        <ServicesList limit={6} />
        <Reveal className="mt-10">
          <Button href="/services" variant="ghost">
            All services
          </Button>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading eyebrow="Process" title="Simple, transparent, fast." />
        <Process />
      </section>

      <CTA />
    </>
  );
}
