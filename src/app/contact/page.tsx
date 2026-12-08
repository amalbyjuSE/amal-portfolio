import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { PageHeader } from "@/components/Sections";
import { Reveal, TiltCard } from "@/components/ui";
import { asset } from "@/lib";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  const cards = [
    { k: "Email", v: site.email, href: `mailto:${site.email}` },
    { k: "Phone / WhatsApp", v: site.phone, href: `tel:${site.phoneHref}` },
    { k: "LinkedIn", v: "linkedin.com/in/amalbaiju", href: site.socials[0].href },
    { k: "CV", v: "Download PDF", href: asset(site.resume) },
  ];
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something people love."
        text={`I'm based in ${site.location} and can start right away. Tell me about the role or the project and I'll reply within 24 hours.`}
        variant="liquid"
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-12 md:px-8">
        <div className="space-y-4 md:col-span-5">
          {cards.map((c, i) => (
            <Reveal key={c.k} delay={i * 0.06}>
              <a href={c.href} target={c.href.startsWith("http") || c.k === "CV" ? "_blank" : undefined} rel="noreferrer">
                <TiltCard className="glass group flex items-center justify-between rounded-2xl p-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">{c.k}</p>
                    <p className="mt-1 break-all font-display text-lg font-bold transition-colors group-hover:text-accent md:text-xl">
                      {c.v}
                    </p>
                  </div>
                  <span className="text-xl transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
                </TiltCard>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15} className="md:col-span-7">
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
