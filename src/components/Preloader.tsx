"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const words = ["Design", "Develop", "Create", "Ship", "Hello."];

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [i, setI] = useState(0);
  const [count, setCount] = useState(0);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("ab-loaded")) {
      setSkip(true);
      return;
    }
    const start = Date.now();
    const total = 1900;
    const id = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / total);
      setCount(Math.round(p * 100));
      setI(Math.min(words.length - 1, Math.floor(p * words.length)));
      if (p >= 1) {
        clearInterval(id);
        sessionStorage.setItem("ab-loaded", "1");
        setTimeout(() => setShow(false), 250);
      }
    }, 30);
    return () => clearInterval(id);
  }, []);

  if (skip) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-6 md:p-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex justify-between font-mono text-xs uppercase tracking-[0.25em] text-mute">
            <span>Amal Byju</span>
            <span>Portfolio ©2026</span>
          </div>
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={words[i]}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-6xl font-bold md:text-8xl"
              >
                {words[i]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex items-end justify-between">
            <div className="h-px w-1/2 bg-line">
              <div className="h-px bg-brand transition-[width]" style={{ width: `${count}%` }} />
            </div>
            <span className="font-display text-7xl font-bold tabular-nums md:text-9xl">{count}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
