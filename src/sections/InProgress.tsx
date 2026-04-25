"use client";

import { activeProjects } from "@/data/profile";
import Reveal from "@/components/Reveal";
import { motion } from "framer-motion";

export default function InProgress() {
  return (
    <section className="relative py-28 bg-paper-deep/60 border-y border-ink/10">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="flex items-baseline justify-between gap-6 flex-wrap">
          <Reveal>
            <h2 className="font-display text-[40px] leading-[1] tracking-tight sm:text-[56px]">
              <span className="italic font-light">Currently</span> shipping.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/40 bg-sage/10 px-4 py-2 text-[12px] uppercase tracking-[0.18em] text-sage font-mono">
              <span className="h-2 w-2 rounded-full bg-sage animate-pulse" />
              {activeProjects.length} active contracts
            </span>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {activeProjects.map((p, i) => (
            <motion.li
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="group relative flex flex-col gap-4 rounded-3xl border border-ink/12 bg-paper p-7 hover:-translate-y-1 hover:border-ink/40 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Since {p.start}
                </span>
                <span className="rounded-full bg-sage/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-sage">
                  Live
                </span>
              </div>

              <h3 className="font-display text-[24px] leading-[1.1] tracking-tight">
                {p.title}
              </h3>

              <p className="text-[14px] leading-[1.6] text-ink-muted">
                {p.description}
              </p>

              <div className="mt-auto pt-5 grid grid-cols-2 gap-3 border-t border-ink/15">
                <Mini k="Hours" v={String(p.hours)} />
                <Mini k="Earned" v={p.earned} />
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Mini({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="eyebrow">{k}</div>
      <div className="font-display text-lg tnum">{v}</div>
    </div>
  );
}
