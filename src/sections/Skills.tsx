"use client";

import { profile } from "@/data/profile";
import Reveal from "@/components/Reveal";
import { motion } from "framer-motion";

export default function Skills() {
  const max = Math.max(...profile.insights.map((i) => i.count));

  return (
    <section className="relative py-32 bg-paper-soft border-y border-ink/10">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <span className="eyebrow brackets">04 — what clients say back</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-[48px] leading-[1] tracking-tight sm:text-[64px]">
                Insights from <br />
                <span className="font-light italic text-clay">
                  completed jobs.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-[15px] leading-[1.7] text-ink-soft">
                Strength tags clients picked unprompted on Upwork, weighted by
                how often they were chosen across {profile.stats.completedJobs}{" "}
                completed projects.
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <ul className="flex flex-wrap gap-3">
              {profile.insights.map((s, i) => {
                const w = 0.65 + (s.count / max) * 0.55;
                return (
                  <motion.li
                    key={s.label}
                    initial={{ opacity: 0, y: 24, scale: 0.92 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      delay: i * 0.06,
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className="group inline-flex items-center gap-3 rounded-full border border-ink/15 bg-paper px-5 py-3 hover:border-clay/60 hover:bg-paper-soft transition-colors"
                    style={{ fontSize: `${w}rem` }}
                  >
                    <span
                      className="font-display tracking-tight"
                      style={{ fontSize: `${w * 1.15}rem` }}
                    >
                      {s.label}
                    </span>
                    <span className="font-mono tnum text-[11px] text-clay">
                      ×{s.count}
                    </span>
                  </motion.li>
                );
              })}
            </ul>

            <Reveal delay={0.4}>
              <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <Cred title="Identity" value="Verified" />
                <Cred title="Education" value="BSCS, IUB" />
                <Cred title="Worked at" value="ThoughtfulAI" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Cred({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-ink/12 bg-paper p-5">
      <div className="eyebrow">{title}</div>
      <div className="mt-2 font-display text-xl">{value}</div>
    </div>
  );
}
