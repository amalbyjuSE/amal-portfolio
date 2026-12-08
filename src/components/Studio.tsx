"use client";

import { motion } from "framer-motion";
import { Reveal, SectionHeading, TiltCard } from "./ui";

function SocialPosts() {
  const posts = [
    {
      bg: "bg-lime text-night",
      tag: "Announcement",
      title: "We're launching something new.",
      foot: "Swipe →",
    },
    {
      bg: "bg-gradient-to-br from-violet to-cyan text-paper",
      tag: "Tip of the week",
      title: "5 ways to make your website 2× faster",
      foot: "Save for later",
    },
    {
      bg: "bg-coral text-night",
      tag: "Hiring",
      title: "Join the team that builds what's next.",
      foot: "Link in bio",
    },
    {
      bg: "bg-paper text-ink",
      tag: "Case study",
      title: "100+ pages. Zero downtime.",
      foot: "Read on the blog",
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {posts.map((p, i) => (
        <Reveal key={i} delay={i * 0.08}>
          <TiltCard className={`relative aspect-square overflow-hidden rounded-3xl p-5 ${p.bg}`}>
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink font-display text-[10px] font-bold text-paper">
                AB
              </span>
              <span className="text-[11px] font-semibold opacity-80">@brand</span>
            </div>
            <span className="mt-4 inline-block rounded-full border border-current px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest opacity-80">
              {p.tag}
            </span>
            <p className="mt-3 font-display text-2xl font-bold leading-tight lg:text-xl xl:text-2xl">{p.title}</p>
            <span className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-widest opacity-70">
              {p.foot}
            </span>
            <span className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full border-[10px] border-current opacity-15" />
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}

function PodcastKit() {
  return (
    <div className="grid gap-4 md:grid-cols-5">
      <Reveal className="md:col-span-2">
        <TiltCard className="relative aspect-square overflow-hidden rounded-3xl bg-ink-3 p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(139,92,246,0.55),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_90%,rgba(198,255,61,0.35),transparent_50%)]" />
          <div className="relative flex h-full flex-col justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-paper/70">Podcast · S2</span>
            <div>
              <p className="font-display text-6xl font-bold leading-[0.85] tracking-tighter">
                Build
                <br />
                <span className="text-accent">Loud.</span>
              </p>
              <p className="mt-4 text-sm text-paper/70">Conversations on tech, design & growth</p>
            </div>
            <div className="flex h-8 items-end gap-[3px]">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-full bg-paper/80"
                  animate={{ height: ["15%", `${25 + ((i * 53) % 75)}%`, "15%"] }}
                  transition={{ duration: 1 + (i % 4) * 0.25, repeat: Infinity, delay: i * 0.02 }}
                />
              ))}
            </div>
          </div>
        </TiltCard>
        <p className="mt-3 font-mono text-xs text-mute">Podcast cover · 3000×3000</p>
      </Reveal>

      <Reveal delay={0.1} className="md:col-span-3">
        <TiltCard className="relative aspect-video overflow-hidden rounded-3xl bg-gradient-to-br from-coral via-violet to-ink">
          <div className="grid-bg absolute inset-0" />
          <div className="absolute inset-0 flex flex-col justify-between p-8">
            <span className="w-fit rounded-md bg-lime px-2 py-1 font-mono text-[10px] font-bold uppercase text-night">
              EP. 12
            </span>
            <p className="max-w-sm font-display text-4xl font-bold leading-[0.95] md:text-5xl">
              Why your website is <span className="text-accent underline decoration-4">losing</span> customers
            </p>
          </div>
          <div className="absolute bottom-6 right-6 grid h-16 w-16 place-items-center rounded-full bg-paper text-2xl text-ink shadow-2xl">
            ▶
          </div>
          <span className="absolute bottom-6 right-28 rounded bg-ink/80 px-2 py-0.5 font-mono text-xs">42:18</span>
        </TiltCard>
        <p className="mt-3 font-mono text-xs text-mute">YouTube thumbnail · 1280×720</p>
      </Reveal>
    </div>
  );
}

function VideoTimeline() {
  const tracks = [
    { name: "V2 · Titles", color: "bg-lime/80", clips: [[5, 18], [40, 15], [72, 20]] },
    { name: "V1 · Footage", color: "bg-violet/80", clips: [[0, 30], [31, 25], [57, 43]] },
    { name: "A1 · Voice", color: "bg-cyan/70", clips: [[0, 62], [64, 36]] },
    { name: "A2 · Music", color: "bg-coral/70", clips: [[0, 100]] },
  ];
  return (
    <Reveal>
      <div className="overflow-hidden rounded-3xl border border-line bg-ink-2">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-coral/80" />
            <span className="h-3 w-3 rounded-full bg-lime/80" />
            <span className="h-3 w-3 rounded-full bg-cyan/80" />
          </div>
          <span className="font-mono text-xs text-mute">reel_launch_final_v3.mp4 · 9:16 · 00:30</span>
          <span className="font-mono text-xs text-accent">● REC</span>
        </div>
        <div className="grid md:grid-cols-[1fr_16rem]">
          <div className="relative space-y-3 p-6">
            <div className="mb-2 flex justify-between pl-28 font-mono text-[10px] text-mute">
              {["00:00", "00:05", "00:10", "00:15", "00:20", "00:25", "00:30"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {tracks.map((t) => (
              <div key={t.name} className="flex items-center gap-4">
                <span className="w-24 shrink-0 font-mono text-[10px] text-mute">{t.name}</span>
                <div className="relative h-9 flex-1 rounded-lg bg-ink-3">
                  {t.clips.map(([l, w], i) => (
                    <span
                      key={i}
                      className={`absolute inset-y-1 rounded-md ${t.color}`}
                      style={{ left: `${l}%`, width: `${w}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
            <div className="pointer-events-none absolute bottom-4 left-[calc(1.5rem+7rem)] right-6 top-10">
              <motion.div
                className="absolute inset-y-0 w-px bg-paper shadow-[0_0_12px_2px_rgba(242,240,234,0.6)]"
                animate={{ left: ["0%", "100%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              >
                <span className="absolute -left-1.5 -top-2 h-3 w-3 rotate-45 bg-paper" />
              </motion.div>
            </div>
          </div>
          <div className="border-t border-line p-6 md:border-l md:border-t-0">
            <div className="relative mx-auto aspect-[9/16] w-32 overflow-hidden rounded-2xl bg-gradient-to-b from-violet to-ink">
              <motion.p
                className="absolute inset-x-2 bottom-10 text-center font-display text-sm font-bold"
                animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Captions that <span className="bg-lime px-1 text-night">pop</span>
              </motion.p>
            </div>
            <ul className="mt-5 space-y-1 font-mono text-[11px] text-mute">
              <li>✓ Auto subtitles</li>
              <li>✓ Brand intro / outro</li>
              <li>✓ Motion graphics</li>
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function Newsletter() {
  return (
    <Reveal>
      <TiltCard className="mx-auto max-w-md overflow-hidden rounded-3xl bg-paper text-ink">
        <div className="bg-ink p-6 text-paper">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">The Monthly · Issue 08</p>
          <p className="mt-2 font-display text-3xl font-bold leading-none">What we shipped this month</p>
        </div>
        <div className="space-y-4 p-6">
          <div className="h-32 rounded-2xl bg-gradient-to-br from-brand via-[#ff8a5c] to-ink-3" />
          <p className="font-display text-lg font-bold">New website is live 🎉</p>
          <p className="text-sm text-ink/70">
            Faster pages, a fresh look and a brand-new blog. Here&apos;s everything that changed and why.
          </p>
          <span className="inline-block rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper">Read more →</span>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="h-16 rounded-xl bg-ink/10" />
            <div className="h-16 rounded-xl bg-ink/10" />
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}

function BrandSystem() {
  const colors = [
    { n: "Ink", h: "#0C0C0D", c: "bg-night border border-line" },
    { n: "Paper", h: "#F3F2EE", c: "bg-snow border border-line" },
    { n: "Ember", h: "#FF5A1F", c: "bg-brand" },
    { n: "Stone", h: "#6B6A66", c: "bg-[#6b6a66]" },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Reveal>
        <div className="glass h-full rounded-3xl p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">Colour</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {colors.map((c) => (
              <div key={c.n}>
                <div className={`aspect-square rounded-2xl ${c.c}`} />
                <p className="mt-2 text-sm font-semibold">{c.n}</p>
                <p className="font-mono text-[11px] text-mute">{c.h}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="glass h-full rounded-3xl p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">Typography</p>
          <p className="mt-6 font-display text-8xl font-bold leading-none">Aa</p>
          <p className="mt-2 text-sm text-mute">Syne — display, 500–800</p>
          <div className="mt-8 space-y-3 border-t border-line pt-6">
            <p className="font-display text-4xl font-bold">Heading 64/72</p>
            <p className="text-lg">Body — Inter 18/28, easy to read.</p>
            <p className="font-mono text-sm text-accent">Mono — JetBrains, for details.</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function Calendar() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const items: Record<number, { t: string; c: string }[]> = {
    0: [{ t: "LinkedIn · Insight", c: "bg-cyan/20 text-cyan" }],
    1: [{ t: "IG Reel · BTS", c: "bg-coral/20 text-coral" }],
    2: [
      { t: "Blog · Case study", c: "bg-lime/20 text-accent" },
      { t: "X · Thread", c: "bg-paper/10 text-paper" },
    ],
    3: [{ t: "Podcast clip", c: "bg-violet/20 text-violet" }],
    4: [{ t: "Newsletter", c: "bg-lime/20 text-accent" }],
    5: [{ t: "IG Carousel", c: "bg-coral/20 text-coral" }],
    6: [],
  };
  return (
    <Reveal>
      <div className="overflow-x-auto rounded-3xl border border-line">
        <div className="grid min-w-[44rem] grid-cols-7">
          {days.map((d, i) => (
            <div key={d} className="min-h-40 border-r border-line p-4 last:border-r-0">
              <p className="font-mono text-xs text-mute">{d}</p>
              <div className="mt-3 space-y-2">
                {items[i].map((x) => (
                  <motion.div
                    key={x.t}
                    whileHover={{ scale: 1.05, rotate: -1 }}
                    className={`rounded-lg px-2.5 py-2 text-[11px] font-semibold ${x.c}`}
                  >
                    {x.t}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

const tools = [
  "Figma",
  "Canva",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Premiere Pro",
  "CapCut",
  "Google Analytics",
  "Meta Business Suite",
  "WordPress / CMS",
  "Mailchimp",
];

export default function Studio() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeading
          eyebrow="Social creatives"
          title="Scroll-stopping posts."
          text="On-brand templates for announcements, tips, hiring and case studies — built to be reused by the whole team."
        />
        <SocialPosts />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeading eyebrow="Podcast & YouTube" title="Covers, thumbnails & clips." />
        <PodcastKit />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeading
          eyebrow="Video & motion"
          title="Long-form in, short-form out."
          text="Repurposing podcasts and promos into reels with subtitles, transitions, branding and motion graphics."
        />
        <VideoTimeline />
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:px-8">
        <SectionHeading
          eyebrow="Email & newsletters"
          title="Newsletters people actually open."
          text="Clean, mobile-first email layouts with clear hierarchy and one strong call to action."
        />
        <Newsletter />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeading eyebrow="Brand system" title="Consistency is the brand." />
        <BrandSystem />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeading
          eyebrow="Planning"
          title="A content calendar that runs itself."
          text="Planned, scheduled and measured — so every channel stays active and on-message."
        />
        <Calendar />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionHeading eyebrow="Toolbox" title="Creative tools I use." />
        <div className="flex flex-wrap gap-3">
          {tools.map((t, i) => (
            <Reveal key={t} delay={i * 0.04}>
              <span className="inline-block rounded-full border border-line px-6 py-3 font-display text-lg transition-colors hover:border-paper hover:bg-paper hover:text-ink">
                {t}
              </span>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
