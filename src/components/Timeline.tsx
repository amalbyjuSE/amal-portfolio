"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/site";

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <div ref={ref} className="relative overflow-x-clip">
      <div className="absolute bottom-0 left-4 top-0 w-px bg-line md:left-1/2" />
      <motion.div
        style={{ scaleY }}
        className="absolute bottom-0 left-4 top-0 w-px origin-top bg-brand md:left-1/2"
      />
      <div className="space-y-16">
        {experience.map((e, i) => {
          const right = i % 2 === 1;
          return (
            <motion.div
              key={e.company}
              initial={{ opacity: 0, x: right ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className={`relative pl-14 md:w-1/2 md:pl-0 ${right ? "md:ml-auto md:pl-14" : "md:pr-14"}`}
            >
              <span
                className={`absolute left-4 top-8 z-10 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full border-2 border-brand bg-ink ${
                  right ? "md:left-0" : "md:left-auto md:right-0 md:translate-x-1/2"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
              <div className="glass rounded-3xl p-8 transition-colors duration-500 hover:border-brand/40">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{e.period}</p>
                <h3 className="mt-3 font-display text-2xl font-bold">{e.role}</h3>
                <p className="mt-1 text-paper/70">
                  {e.company} · <span className="text-mute">{e.location}</span>
                </p>
                <ul className="mt-6 space-y-3">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-paper/75">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mute" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
