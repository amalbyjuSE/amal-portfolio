"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/site";

export function ProjectCover({ p, large = false }: { p: Project; large?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${p.gradient} ${
        large ? "aspect-[16/8]" : "aspect-[4/3]"
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_40%)]" />
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="absolute -bottom-10 -right-10 h-60 w-60 rounded-full bg-ink/30 blur-3xl" />
      <span
        className={`absolute inset-0 grid place-items-center font-display font-bold text-night/85 mix-blend-overlay transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110 group-hover:rotate-[-4deg] ${
          large ? "text-[12rem]" : "text-[7rem]"
        }`}
      >
        {p.glyph}
      </span>
      <div className="absolute left-5 right-5 top-5 flex items-center gap-1.5 rounded-full bg-ink/25 px-3 py-2 backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-paper/70" />
        <span className="h-2 w-2 rounded-full bg-paper/50" />
        <span className="h-2 w-2 rounded-full bg-paper/30" />
        <span className="ml-3 truncate font-mono text-[10px] text-paper/90">{p.slug}.app</span>
      </div>
      <span className="absolute bottom-5 left-5 rounded-full bg-ink/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-paper">
        {p.category} · {p.year}
      </span>
    </div>
  );
}

export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/work/${p.slug}`} className="group block" data-cursor="hover">
        <div className="transition-transform duration-700 ease-out-expo group-hover:-translate-y-2">
          <ProjectCover p={p} />
        </div>
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                {p.title}
              </span>
            </h3>
            <p className="mt-2 text-mute">{p.tagline}</p>
          </div>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
            →
          </span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.stack.slice(0, 4).map((s) => (
            <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-paper/70">
              {s}
            </span>
          ))}
        </div>
      </Link>
    </motion.article>
  );
}
