"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Magnetic from "@/components/Magnetic";

export default function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const fade = useTransform(scrollYProgress, [0, 1], [1, 0.5]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden pt-36 sm:pt-44 pb-20"
    >
      {/* Decorative serif giant letter */}
      <motion.div
        aria-hidden
        style={{ y, opacity: fade }}
        className="pointer-events-none absolute -right-12 top-20 select-none font-display text-[26vw] leading-[0.85] text-clay/8 sm:text-[22vw]"
      >
        a&amp;
      </motion.div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-y-10 px-6 sm:px-10">
        {/* Top tag row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="col-span-12 flex flex-wrap items-center gap-4 text-[12px] text-ink-muted"
        >
          <span className="inline-flex items-center gap-2 rounded-full pill px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
            </span>
            <span className="font-mono uppercase tracking-[0.16em]">
              Open for new work · {profile.responseTime}
            </span>
          </span>

          <span className="hidden sm:inline-flex items-center gap-2 rounded-full pill px-3 py-1.5">
            <Sparkles size={12} className="text-clay" />
            <span className="font-mono uppercase tracking-[0.16em]">
              Ex–ThoughtfulAI · Production grade
            </span>
          </span>
        </motion.div>

        {/* Headline */}
        <div className="col-span-12 lg:col-span-9">
          <h1 className="font-display tracking-[-0.02em] text-[15vw] leading-[0.86] sm:text-[12vw] lg:text-[9.2vw]">
            <Line delay={0.25}>
              <span className="font-light italic text-ink/85">I build</span>
            </Line>
            <Line delay={0.4}>
              <span className="relative inline-block">
                <span className="font-medium">automations</span>
                <svg
                  aria-hidden
                  viewBox="0 0 600 18"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-[0.18em] w-full text-clay"
                >
                  <path
                    d="M2,10 C150,2 300,16 598,8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              <span className="font-light italic text-ink/70">that</span>
            </Line>
            <Line delay={0.55}>
              <span className="font-medium">survive</span>{" "}
              <span className="font-display italic text-clay">production.</span>
            </Line>
          </h1>
        </div>

        {/* Right rail meta */}
        <div className="col-span-12 lg:col-span-3 lg:pt-10 flex flex-col gap-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="text-[15px] leading-[1.55] text-ink-soft max-w-xs"
          >
            <span className="font-display italic text-ink">
              {profile.displayName}
            </span>
            <span className="block text-ink-muted">{profile.title}</span>
            <span className="block text-ink-muted">{profile.subtitle}</span>
          </motion.p>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-5xl text-clay tnum">
              $20<span className="text-2xl text-ink-muted">/hr</span>
            </span>
          </div>
        </div>

        {/* Bottom row: CTAs + meta */}
        <div className="col-span-12 mt-2 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#contact"
                data-cursor="let’s talk"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-[14px] text-paper hover:bg-clay transition-colors duration-500"
              >
                Start a project
                <span className="grid h-7 w-7 place-items-center rounded-full bg-paper/10 group-hover:bg-paper/20 transition-colors">
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href="#projects"
                data-cursor="see"
                className="group inline-flex items-center gap-3 rounded-full border border-ink/20 px-7 py-4 text-[14px] text-ink hover:border-ink/60 transition-colors"
              >
                Browse 13 case studies
              </a>
            </Magnetic>
          </div>

          <div className="grid grid-cols-3 gap-6 max-w-md text-[13px]">
            <Meta k="Total jobs" v="17" />
            <Meta k="Hours logged" v="1,588" />
            <Meta k="Rating" v="5.0 ★" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={{ y: 0 }}
        transition={{ delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-ink/15 pt-3">
      <span className="eyebrow">{k}</span>
      <span className="font-display text-2xl tnum">{v}</span>
    </div>
  );
}
