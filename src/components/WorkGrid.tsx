"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { projects } from "@/data/site";
import ProjectCard from "./ProjectCard";

const filters = ["All", "Web", "ERP", "Mobile"] as const;

export default function WorkGrid() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = f === "All" ? projects : projects.filter((p) => p.category === f);
  return (
    <>
      <div className="mb-14 flex flex-wrap gap-2">
        {filters.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            className={`relative rounded-full px-5 py-2.5 text-sm transition-colors ${
              f === x ? "text-ink" : "border border-line text-paper/70 hover:text-paper"
            }`}
          >
            {f === x && (
              <motion.span layoutId="work-filter" className="absolute inset-0 -z-10 rounded-full bg-paper" />
            )}
            {x}
            <span className="ml-2 font-mono text-[10px] opacity-60">
              {x === "All" ? projects.length : projects.filter((p) => p.category === x).length}
            </span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-x-10 gap-y-16 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <ProjectCard p={p} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
