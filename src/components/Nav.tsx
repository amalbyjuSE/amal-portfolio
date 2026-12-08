"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import Magnetic from "./Magnetic";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
          <Link href="/" className="group relative z-50 flex items-center gap-3" aria-label="Home">
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-paper font-display text-sm font-bold text-ink">
              <span className="transition-transform duration-500 group-hover:-translate-y-10">AB</span>
              <span className="absolute translate-y-10 transition-transform duration-500 group-hover:translate-y-0">✦</span>
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-wide sm:block">
              {site.name}
              <span className="block font-mono text-[10px] font-normal uppercase tracking-[0.2em] text-mute">
                {site.location}
              </span>
            </span>
          </Link>

          <nav
            className={`hidden items-center gap-1 rounded-full px-2 py-1.5 transition-all duration-500 lg:flex ${
              scrolled ? "glass" : ""
            }`}
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  isActive(item.href) ? "text-ink" : "text-paper/70 hover:text-paper"
                }`}
              >
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-paper"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Magnetic className="hidden md:block">
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-paper/20 px-5 py-2.5 text-sm font-medium"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-paper transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-ink">Let&apos;s talk</span>
                <span className="relative h-2 w-2 rounded-full bg-brand" />
              </Link>
            </Magnetic>
            <button
              onClick={() => setOpen((v) => !v)}
              className="relative z-50 grid h-11 w-11 place-items-center rounded-full border border-paper/20 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span
                className={`absolute h-px w-5 bg-paper transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-1"
                }`}
              />
              <span
                className={`absolute h-px w-5 bg-paper transition-transform duration-300 ${
                  open ? "-rotate-45" : "translate-y-1"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink-2 px-6 pb-10 pt-28 lg:hidden"
          >
            <ul className="space-y-1">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-baseline gap-4 font-display text-5xl font-bold ${
                      isActive(item.href) ? "text-accent" : "text-paper"
                    }`}
                  >
                    <span className="font-mono text-xs text-mute">0{i + 1}</span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="space-y-2 text-sm text-mute">
              <a href={`mailto:${site.email}`} className="block text-paper">
                {site.email}
              </a>
              <div className="flex gap-4">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
