import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCover } from "@/components/ProjectCard";
import { CTA } from "@/components/Sections";
import { Eyebrow, Reveal, SplitText } from "@/components/ui";
import { projects } from "@/data/site";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.title ?? "Project", description: p?.tagline };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-40 md:px-8 md:pt-48">
        <Link href="/work" className="font-mono text-xs uppercase tracking-[0.2em] text-mute hover:text-accent">
          ← All work
        </Link>
        <div className="mt-8">
          <Eyebrow>
            {p.category} · {p.year}
          </Eyebrow>
        </div>
        <SplitText
          as="h1"
          immediate
          delay={0.45}
          text={p.title}
          className="mt-6 break-words font-display text-[2.6rem] font-bold leading-[0.95] tracking-[-0.03em] sm:text-5xl md:text-8xl"
        />
        <Reveal delay={0.3}>
          <p className="mt-6 max-w-2xl text-xl text-paper/75">{p.tagline}</p>
        </Reveal>

        <Reveal delay={0.4} className="mt-14">
          <div className="group">
            <ProjectCover p={p} large />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {[
            ["Role", p.role],
            ["Year", p.year],
            ["Stack", p.stack.join(" · ")],
          ].map(([k, v]) => (
            <div key={k} className="bg-ink p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">{k}</p>
              <p className="mt-2">{v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Overview</p>
        </div>
        <Reveal className="md:col-span-8">
          <p className="font-display text-2xl leading-snug md:text-3xl">{p.summary}</p>
        </Reveal>

        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">The challenge</p>
        </div>
        <Reveal className="md:col-span-8">
          <p className="text-lg leading-relaxed text-paper/75">{p.challenge}</p>
        </Reveal>

        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">What I did</p>
        </div>
        <div className="space-y-4 md:col-span-8">
          {p.solution.map((s, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="flex gap-5 rounded-2xl border border-line p-6">
                <span className="font-mono text-sm text-mute">0{i + 1}</span>
                <p className="text-paper/85">{s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {p.outcomes.map((o, i) => (
            <Reveal key={o.label} delay={i * 0.08}>
              <div className={`rounded-3xl bg-gradient-to-br ${p.gradient} p-[1px]`}>
                <div className="rounded-[calc(1.5rem-1px)] bg-ink p-10">
                  <p className="font-display text-5xl font-bold">{o.value}</p>
                  <p className="mt-2 text-mute">{o.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <Link href={`/work/${next.slug}`} className="group block border-y border-line py-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">Next project</p>
          <div className="mt-4 flex items-center justify-between gap-6">
            <h2 className="min-w-0 break-words font-display text-3xl font-bold transition-colors sm:text-4xl group-hover:text-accent md:text-7xl">
              {next.title}
            </h2>
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-line text-2xl transition-all duration-500 group-hover:rotate-[-45deg] group-hover:bg-paper group-hover:text-ink">
              →
            </span>
          </div>
        </Link>
      </section>

      <CTA />
    </>
  );
}
