"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { projects, type Project } from "@/data/profile";
import { ArrowUpRight, Star } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Projects() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="projects" className="relative py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <Reveal>
              <span className="eyebrow brackets">05 — selected work</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-[48px] leading-[1] tracking-tight sm:text-[72px]">
                <span className="font-light italic">A few</span> things I&apos;ve
                <br /> shipped <span className="text-clay italic">recently.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-xs text-[14px] text-ink-muted">
              Hover or tap a row to expand. Every entry below is a real
              completed contract on Upwork — descriptions and reviews are the
              client&apos;s own words.
            </p>
          </Reveal>
        </div>

        <div className="mt-14">
          <div className="hidden sm:grid grid-cols-12 gap-4 px-6 pb-3 eyebrow">
            <span className="col-span-1">#</span>
            <span className="col-span-7">Project</span>
            <span className="col-span-2">Year</span>
            <span className="col-span-2 text-right">Earned</span>
          </div>

          <ul className="border-t border-ink/15">
            {projects.map((p, i) => (
              <ProjectRow
                key={i}
                project={p}
                index={i}
                isOpen={active === i}
                onToggle={() => setActive(active === i ? null : i)}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ProjectRow({
  project,
  index,
  isOpen,
  onToggle,
}: {
  project: Project;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const year = project.end?.split(",").pop()?.trim() ?? "—";
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.04, duration: 0.6 }}
      className="border-b border-ink/15"
    >
      <button
        onClick={onToggle}
        data-cursor={isOpen ? "close" : "open"}
        className="group grid w-full grid-cols-12 items-center gap-4 px-2 sm:px-6 py-7 text-left hover:bg-paper-soft transition-colors"
      >
        <span className="col-span-1 font-mono text-[12px] text-ink-muted tnum">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="col-span-12 sm:col-span-7 font-display text-[24px] sm:text-[30px] leading-[1.1] tracking-tight">
          <span className="transition-colors group-hover:text-clay">
            {project.title}
          </span>
        </span>
        <span className="col-span-6 sm:col-span-2 font-mono text-[12px] uppercase tracking-[0.16em] text-ink-muted">
          {year}
        </span>
        <span className="col-span-6 sm:col-span-2 text-right font-display text-[20px] tnum">
          {project.earned}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-12 gap-6 px-2 sm:px-6 pb-10 pt-2">
              <div className="col-span-12 lg:col-span-7">
                <p className="text-[15.5px] leading-[1.7] text-ink-soft max-w-2xl">
                  {project.description}
                </p>

                {project.image && (
                  <motion.figure
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.6 }}
                    className="mt-7 overflow-hidden rounded-2xl border border-ink/12 bg-[#0b0b0d] shadow-[0_30px_60px_-40px_rgba(31,26,28,0.6)]"
                  >
                    <Image
                      src={project.image}
                      alt={`${project.title} — screenshot`}
                      width={1600}
                      height={620}
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="h-auto w-full"
                    />
                  </motion.figure>
                )}

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ink/15 bg-paper-soft px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {project.testimonial && (
                  <blockquote className="mt-8 border-l-2 border-clay pl-5">
                    <p className="font-display italic text-[18px] leading-[1.55] text-ink">
                      &ldquo;{project.testimonial.text}&rdquo;
                    </p>
                    <footer className="mt-3 eyebrow">
                      — {project.testimonial.from === "client"
                        ? "Client review"
                        : "My note to client"}
                    </footer>
                  </blockquote>
                )}
              </div>

              <div className="col-span-12 lg:col-span-4 lg:col-start-9 flex flex-col gap-4">
                <Detail k="Window" v={`${project.start}${project.end ? ` → ${project.end}` : ""}`} />
                {project.hours && <Detail k="Hours" v={`${project.hours}`} />}
                {project.rate && <Detail k="Rate" v={project.rate} />}
                <Detail k="Pricing" v={project.pricing === "hourly" ? "Hourly" : "Fixed price"} />
                {project.rating !== undefined && (
                  <div className="flex items-center justify-between border-t border-ink/15 pt-3">
                    <span className="eyebrow">Rating</span>
                    <span className="flex items-center gap-1.5 font-display text-lg tnum">
                      {project.rating.toFixed(1)}
                      <Star size={14} className="fill-ochre stroke-ochre" />
                    </span>
                  </div>
                )}
                {project.client && (
                  <div className="rounded-2xl border border-ink/12 bg-paper-soft p-5">
                    <div className="eyebrow">Client</div>
                    <div className="mt-2 font-display text-lg">
                      {project.client.country}
                      {project.client.city ? ` · ${project.client.city}` : ""}
                    </div>
                    <div className="mt-1 text-[13px] text-ink-muted">
                      {project.client.spent} total spent · {project.client.hires}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

function Detail({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-t border-ink/15 pt-3">
      <span className="eyebrow">{k}</span>
      <span className="font-display text-lg text-right">{v}</span>
    </div>
  );
}

export function ActiveBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-sage/40 bg-sage/10 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-sage">
      <ArrowUpRight size={10} /> active
    </span>
  );
}
