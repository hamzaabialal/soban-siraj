"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { snapshots } from "@/data/profile";
import Reveal from "@/components/Reveal";

export default function Snapshots() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="flex items-end justify-between gap-8 flex-wrap mb-14">
          <div>
            <Reveal>
              <span className="eyebrow brackets">06 — visual proof</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-[48px] leading-[1] tracking-tight sm:text-[68px]">
                <span className="italic font-light">Selected</span> snapshots
                <br /> from <span className="text-clay italic">real builds.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-[14px] text-ink-muted">
              Real product UIs and live n8n graphs from delivered work — not
              dashboards from a template. Hover any tile to lift it.
            </p>
          </Reveal>
        </div>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {snapshots.map((s, i) => (
            <motion.li
              key={s.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: (i % 4) * 0.08,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className={`group relative overflow-hidden rounded-3xl border border-ink/12 bg-[#0b0b0d] ${
                s.span === 2 ? "lg:col-span-4" : "lg:col-span-2"
              }`}
              data-cursor="view"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={s.src}
                  alt={s.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 45%, rgba(11,11,13,0.85))",
                  }}
                />
                <div className="absolute left-5 top-5">
                  <span className="rounded-full bg-paper/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                    {s.tag}
                  </span>
                </div>
                <div className="absolute inset-x-5 bottom-5 text-paper">
                  <h3 className="font-display text-[22px] leading-[1.15] tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-[13px] leading-[1.55] text-paper/75">
                    {s.caption}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
