"use client";

import { motion } from "framer-motion";
import { TiltCard } from "./ui";

const groups = [
  {
    title: "Frontend",
    tools: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "HTML5 / CSS3", "Three.js", "Framer Motion", "Angular"],
  },
  {
    title: "Backend & data",
    tools: ["PHP", "C# / .NET Core", "REST APIs", "SQL Server", "MySQL", "PostgreSQL", "Python", "JWT / OAuth 2.0"],
  },
  {
    title: "Design & content",
    tools: ["Figma", "Canva", "Adobe Photoshop", "Adobe Illustrator", "Premiere Pro", "CapCut", "CMS", "UI / UX"],
  },
  {
    title: "Growth & delivery",
    tools: ["SEO", "Google Analytics", "Power BI", "Core Web Vitals", "Git", "Docker", "Azure", "CI / CD"],
  },
];

export default function Toolkit() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map((g, gi) => (
        <motion.div
          key={g.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: (gi % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltCard className="glass h-full overflow-hidden rounded-3xl p-7">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">{g.title}</h3>
              <span className="font-mono text-xs text-mute">0{gi + 1}</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {g.tools.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.04 }}
                  className="flex min-h-14 items-center justify-center rounded-2xl border border-line bg-ink/50 px-2 py-3 text-center text-[13px] font-medium leading-tight transition-colors hover:border-paper/40"
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  );
}
