"use client";

import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/site";
import { Eyebrow } from "./ui";

export default function Carousel3D() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);
  const n = projects.length;

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, (v) => -v * distance);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  useEffect(
    () => scrollYProgress.on("change", (v) => setActive(Math.min(n - 1, Math.floor(v * n)))),
    [scrollYProgress, n],
  );

  return (
    <section ref={section} className="relative" style={{ height: `calc(100svh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-5 md:px-8">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] md:text-6xl">
              Featured <span className="text-gradient">projects</span>
            </h2>
          </div>
          <p className="hidden font-mono text-xs text-mute md:block">
            <span className="text-paper">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
          </p>
        </div>

        <motion.div
          ref={track}
          style={{ x }}
          className="mt-10 flex w-max gap-5 px-5 md:mt-14 md:gap-8 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] md:pr-16"
        >
          {projects.map((p, i) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="group relative block w-[82vw] shrink-0 sm:w-[30rem] lg:w-[34rem]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] border border-line">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${p.gradient} transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
                <span className="absolute inset-0 grid place-items-center font-display text-[6rem] font-bold text-white/80 mix-blend-overlay transition-transform duration-700 group-hover:scale-110 md:text-[8rem]">
                  {p.glyph}
                </span>
                <span className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-night backdrop-blur">
                  {p.category} · {p.year}
                </span>
                <span className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-white text-night opacity-0 transition-all duration-500 group-hover:-rotate-45 group-hover:opacity-100">
                  →
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">{p.title}</h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-mute">{p.tagline}</p>
                </div>
                <span className="font-mono text-xs text-mute">0{i + 1}</span>
              </div>
            </Link>
          ))}
        </motion.div>

        <div className="mx-auto mt-12 w-full max-w-7xl px-5 md:px-8">
          <div className="h-px w-full bg-line">
            <motion.div style={{ width: bar }} className="h-px bg-paper" />
          </div>
        </div>
      </div>
    </section>
  );
}
