"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/site";
import { TiltCard } from "./ui";

export default function SkillBars() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {skillGroups.map((g, gi) => (
        <motion.div
          key={g.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: (gi % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltCard className="glass h-full rounded-3xl p-8">
            <h3 className="font-display text-2xl font-bold">{g.title}</h3>
            <p className="mt-1 text-sm text-mute">{g.blurb}</p>
            <ul className="mt-8 space-y-5">
              {g.items.map((s, i) => (
                <li key={s.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>{s.name}</span>
                    <span className="font-mono text-mute">{s.level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-ink-3">
                    <motion.div
                      className="h-full rounded-full bg-paper"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  );
}
