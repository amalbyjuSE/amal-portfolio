"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { Button, asset } from "./ui";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

const ease = [0.16, 1, 0.3, 1] as const;
const words = ["websites", "brands", "interfaces", "content"];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid overflow-hidden pb-[0.12em] align-bottom">
      <span className="text-gradient invisible col-start-1 row-start-1 pr-[0.08em]" aria-hidden>
        interfaces.
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          className="text-gradient col-start-1 row-start-1 pr-[0.08em]"
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.8, ease }}
        >
          {words[i]}.
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-32 lg:pb-32">
      <div className="grid-bg absolute inset-0" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <motion.div style={{ y, opacity }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-ink-2/70 px-3.5 py-1.5 text-xs text-paper/80 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Available for full-time roles · {site.location}
          </motion.p>

          <h1 className="mt-8 font-display text-[2.7rem] font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.3rem] xl:text-[5rem]">
            <Line delay={0.5}>I design &amp; build</Line>
            <Line delay={0.62}>
              digital <RotatingWord />
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.9, ease }}
            className="mt-7 max-w-lg text-base leading-relaxed text-mute md:text-lg"
          >
            I&apos;m <span className="font-medium text-paper">{site.name}</span>, a{" "}
            {site.intro.charAt(0).toLowerCase() + site.intro.slice(1)}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.9, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button href="/work">View my work</Button>
            <Button href={asset(site.resume)} variant="ghost" external>
              Download CV
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: sceneY }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.4, ease }}
          className="h-[22rem] sm:h-[28rem] lg:h-[36rem]"
        >
          <HeroScene />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute inset-x-0 bottom-0 z-10 hidden lg:block"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-4 border-t border-line px-8">
          {[
            ["Based in", site.location],
            ["Experience", "4+ years · 500+ APIs"],
            ["Currently", "Senior Software Engineer"],
            ["Focus", "Web · Design · Content"],
          ].map(([k, v]) => (
            <div key={k} className="py-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">{k}</p>
              <p className="mt-1.5 text-sm font-medium text-paper">{v}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
