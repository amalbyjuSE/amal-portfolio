"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { site } from "@/data/site";

const topics = ["Full-time role", "Website", "Design", "Social & content", "Other"];

export default function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `[${topic}] ${d.get("company") || "Enquiry"} — from ${d.get("name")}`;
    const body = `${d.get("message")}\n\n— ${d.get("name")}\n${d.get("email")}\n${d.get("company") || ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "peer w-full border-b border-line bg-transparent pb-3 pt-6 text-lg outline-none transition-colors placeholder-transparent focus:border-paper";
  const label =
    "pointer-events-none absolute left-0 top-6 text-mute transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs";

  return (
    <div className="glass relative overflow-hidden rounded-[2rem] p-8 md:p-12">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid min-h-[28rem] place-items-center text-center"
          >
            <div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand text-3xl text-white"
              >
                ✓
              </motion.div>
              <p className="mt-6 font-display text-3xl font-bold">Your email is ready.</p>
              <p className="mt-2 text-mute">Hit send in your mail app. I&apos;ll get back to you within 24 hours.</p>
              <button onClick={() => setSent(false)} className="mt-6 text-sm text-accent underline">
                Write another
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="space-y-8">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-mute">I&apos;m interested in</p>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTopic(t)}
                    className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                      topic === t ? "text-ink" : "border border-line text-paper/70"
                    }`}
                  >
                    {topic === t && (
                      <motion.span layoutId="topic" className="absolute inset-0 -z-10 rounded-full bg-paper" />
                    )}
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="relative">
                <input id="name" name="name" required placeholder="Name" className={field} />
                <label htmlFor="name" className={label}>
                  Your name *
                </label>
              </div>
              <div className="relative">
                <input id="email" name="email" type="email" required placeholder="Email" className={field} />
                <label htmlFor="email" className={label}>
                  Email *
                </label>
              </div>
            </div>
            <div className="relative">
              <input id="company" name="company" placeholder="Company" className={field} />
              <label htmlFor="company" className={label}>
                Company
              </label>
            </div>
            <div className="relative">
              <textarea id="message" name="message" rows={4} required placeholder="Message" className={`${field} resize-none`} />
              <label htmlFor="message" className={label}>
                Tell me about the role or project *
              </label>
            </div>
            <button
              type="submit"
              className="group relative w-full overflow-hidden rounded-full bg-paper py-5 font-semibold text-ink"
            >
              <span className="absolute inset-0 translate-y-full bg-brand transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
              <span className="relative transition-colors duration-500 group-hover:text-white">Send message →</span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
