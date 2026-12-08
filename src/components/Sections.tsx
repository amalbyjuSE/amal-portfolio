"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { process as steps, services, stats } from "@/data/site";
import Scene from "./Scene";
import { Counter, Eyebrow, Reveal, SplitText, TiltCard } from "./ui";

export function PageHeader({
  eyebrow,
  title,
  text,
  variant = "glass",
}: {
  eyebrow: string;
  title: string;
  text: string;
  variant?: "glass" | "liquid" | "panels";
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-40 md:pt-48">
      <div className="grid-bg absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SplitText
            as="h1"
            immediate
            delay={0.45}
            text={title}
            className="mt-6 font-display text-5xl font-bold leading-[1] tracking-[-0.04em] md:text-7xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-mute"
          >
            {text}
          </motion.p>
        </div>
        <div className="h-72 md:col-span-5 md:h-[26rem]">
          <Scene variant={variant} className="h-full w-full" />
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className="bg-ink p-8 md:p-10">
          <p className="font-display text-5xl font-bold md:text-6xl">
            <Counter to={s.value} suffix={s.suffix} />
          </p>
          <p className="mt-3 text-sm text-mute">{s.label}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function ServicesList({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const list = limit ? services.slice(0, limit) : services;
  return (
    <div className="border-t border-line">
      {list.map((s, i) => (
        <div
          key={s.no}
          className="group border-b border-line"
          onMouseEnter={() => setOpen(i)}
          onClick={() => setOpen(open === i ? null : i)}
          data-cursor="hover"
        >
          <div className="flex items-center gap-6 py-7 md:gap-10">
            <span className="font-mono text-sm text-mute">{s.no}</span>
            <h3
              className={`flex-1 font-display text-2xl font-bold transition-all duration-500 md:text-5xl ${
                open === i ? "translate-x-3 text-accent" : "text-paper"
              }`}
            >
              {s.title}
            </h3>
            <span
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                open === i ? "rotate-45 border-paper bg-paper text-ink" : "border-line"
              }`}
            >
              +
            </span>
          </div>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="grid gap-6 pb-8 pl-12 md:grid-cols-2 md:pl-[4.5rem]">
                  <p className="max-w-xl text-lg leading-relaxed text-paper/75">{s.text}</p>
                  <div className="flex flex-wrap content-start gap-2 md:justify-end">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full bg-ink-3 px-4 py-2 font-mono text-xs text-paper/80">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function Bento() {
  return (
    <div className="grid auto-rows-[minmax(14rem,auto)] gap-4 md:grid-cols-6">
      <TiltCard className="glass overflow-hidden rounded-3xl p-8 md:col-span-4 md:row-span-2">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">01 · Web development</p>
        <h3 className="mt-4 max-w-md font-display text-3xl font-bold md:text-4xl">
          Own the website — from codebase to Core Web Vitals.
        </h3>
        <p className="mt-4 max-w-lg text-mute">
          PHP, JavaScript, React 19, Next.js 15 and Tailwind. New features, bug fixes, security and performance on
          live sites — the same discipline I&apos;ve applied to enterprise apps used every day.
        </p>
        <div className="mt-8 rounded-2xl border border-line bg-ink/70 p-5 font-mono text-[12px] leading-6 md:text-[13px]">
          <p className="text-mute">{"// app/page.tsx"}</p>
          <p>
            <span className="text-accent">export default</span> <span className="text-accent">async function</span>{" "}
            <span className="text-paper">Home</span>() {"{"}
          </p>
          <p className="pl-4">
            <span className="text-accent">const</span> posts = <span className="text-accent">await</span>{" "}
            cms.<span className="text-paper">latest</span>(<span className="text-mute">&quot;news&quot;</span>);
          </p>
          <p className="pl-4">
            <span className="text-accent">return</span> {"<"}
            <span className="text-paper">Landing</span> posts={"{"}posts{"}"} /{">"};
          </p>
          <p>{"}"}</p>
        </div>
      </TiltCard>

      <TiltCard className="glass rounded-3xl p-8 md:col-span-2">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">02 · UI / UX</p>
        <h3 className="mt-4 font-display text-2xl font-bold">Layouts people enjoy using.</h3>
        <div className="mt-6 flex gap-2">
          {["#141416", "#6b6a66", "#ecebe6", "#ff5a1f", "#ffffff"].map((c) => (

            <span key={c} className="h-10 flex-1 rounded-lg border border-line" style={{ background: c }} />
          ))}
        </div>
        <p className="mt-3 font-mono text-[11px] text-mute">Brand tokens · type scale · grids</p>
      </TiltCard>

      <TiltCard className="glass rounded-3xl p-8 md:col-span-2">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">03 · Content</p>
        <h3 className="mt-4 font-display text-2xl font-bold">News, blogs & landing pages — on time.</h3>
        <div className="mt-6 space-y-2">
          {["Published · Product launch", "Scheduled · Weekly newsletter", "Draft · Case study"].map((t, i) => (
            <div key={t} className="flex items-center gap-3 rounded-xl bg-ink/60 px-3 py-2 text-xs">
              <span className={`h-2 w-2 rounded-full ${["bg-brand", "bg-paper/60", "bg-mute/40"][i]}`} />
              {t}
            </div>
          ))}
        </div>
      </TiltCard>

      <TiltCard className="glass rounded-3xl p-8 md:col-span-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">04 · Social media</p>
        <h3 className="mt-4 font-display text-2xl font-bold">One brand voice across every channel.</h3>
        <div className="mt-6 flex flex-wrap gap-2">
          {["LinkedIn", "Instagram", "Facebook", "X", "YouTube"].map((n) => (
            <span key={n} className="rounded-full border border-line px-4 py-2 text-sm">
              {n}
            </span>
          ))}
        </div>
      </TiltCard>

      <TiltCard className="glass rounded-3xl p-8 md:col-span-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">05 · Design & video</p>
        <h3 className="mt-4 font-display text-2xl font-bold">Creatives, reels & podcast clips.</h3>
        <div className="mt-6 flex h-12 items-end gap-1">
          {Array.from({ length: 36 }).map((_, i) => (
            <motion.span
              key={i}
              className="flex-1 rounded-full bg-paper/80"
              animate={{ height: ["20%", `${30 + ((i * 37) % 70)}%`, "20%"] }}
              transition={{ duration: 1.2 + (i % 5) * 0.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.03 }}
            />
          ))}
        </div>
      </TiltCard>
    </div>
  );
}

export function Process() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {steps.map((s, i) => (
        <Reveal key={s.step} delay={i * 0.1}>
          <div className="group relative h-full overflow-hidden rounded-3xl border border-line p-8 transition-colors duration-500 hover:border-brand/50">
            <span className="font-display text-7xl font-bold text-outline transition-colors duration-500 group-hover:text-accent/20">
              0{i + 1}
            </span>
            <h3 className="mt-6 font-display text-2xl font-bold">{s.step}</h3>
            <p className="mt-3 text-mute">{s.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-ink-2 p-10 md:p-16">
        <div className="relative grid items-center gap-10 md:grid-cols-2">
          <div>
            <SplitText
              text="Let's make your brand impossible to ignore."
              className="font-display text-4xl font-bold leading-[1] tracking-tight md:text-6xl"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-lg text-mute">
                Website, design, content and social — one person who understands both the code and the creative.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-paper px-8 py-4 font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
              >
                Get in touch <span>→</span>
              </Link>
            </Reveal>
          </div>
          <div className="h-80">
            <Scene variant="panels" className="h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
