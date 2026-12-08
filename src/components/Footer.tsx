"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { Button, asset } from "./ui";

function DubaiTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Dubai",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date()),
      );
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t} GST</span>;
}

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-line bg-ink-2">

      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:grid-cols-12 md:px-8">
        <div className="md:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-mute">Got a project?</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 block font-display text-2xl font-bold tracking-tight transition-colors hover:text-accent sm:text-3xl lg:text-[2.6rem]"
          >
            {site.email}
          </a>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact">Start a conversation</Button>
            <Button href={asset(site.resume)} variant="ghost" external>
              Download CV
            </Button>
          </div>
        </div>

        <div className="md:col-span-3">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-mute">Sitemap</p>
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-paper/80 transition-colors hover:text-accent">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-mute">Elsewhere</p>
          <ul className="space-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-paper/80 hover:text-accent">
                  {s.label} ↗
                </a>
              </li>
            ))}
            <li>
              <a href={`tel:${site.phoneHref}`} className="text-paper/80 hover:text-accent">
                {site.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 border-t border-line px-5 py-6 font-mono text-xs text-mute md:flex-row md:px-8">
        <span>© {new Date().getFullYear()} {site.name}. Designed & built by me.</span>
        <span>
          Dubai · <DubaiTime />
        </span>
        <span>Next.js 15 · React 19 · Tailwind · Three.js</span>
      </div>

      <p
        aria-hidden
        className="pointer-events-none select-none text-center font-display text-[22vw] font-bold leading-[0.8] tracking-tighter text-outline opacity-40"
      >
        AMAL
      </p>
    </footer>
  );
}
