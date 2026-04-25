"use client";

import { profile } from "@/data/profile";
import Reveal from "@/components/Reveal";
import {
  Bot,
  Phone,
  Brain,
  Plug,
  Boxes,
  Shield,
  Layers,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Bot,
  Phone,
  Brain,
  Plug,
  Boxes,
  Shield,
  Layers,
};

export default function Services() {
  return (
    <section id="work" className="relative py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <span className="eyebrow brackets">03 — what i build</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-[48px] leading-[1] tracking-tight sm:text-[64px]">
                Things <span className="font-light italic">I bring</span>
                <br /> to the <span className="text-clay italic">table.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-[15px] leading-[1.7] text-ink-soft">
                Most of my work is the unglamorous middle layer between
                business systems — the part where reliability, idempotency and
                error recovery actually matter.
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {profile.services.map((s, i) => {
                const Icon = iconMap[s.icon] ?? Bot;
                const tilt = (i % 2 === 0 ? -1 : 1) * 0.4;
                return (
                  <Reveal key={s.title} delay={i * 0.06}>
                    <li
                      className="group relative flex flex-col gap-3 rounded-2xl border border-ink/12 bg-paper-soft p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_18px_40px_-30px_rgba(31,26,28,0.6)]"
                      style={{ transform: `rotate(${tilt}deg)` }}
                      data-cursor="explore"
                    >
                      <div className="flex items-center justify-between">
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper transition-colors group-hover:bg-clay">
                          <Icon size={16} strokeWidth={1.6} />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="font-display text-[22px] leading-[1.15] tracking-tight">
                        {s.title}
                      </h3>
                      <p className="text-[14px] leading-[1.55] text-ink-muted">
                        {s.blurb}
                      </p>
                    </li>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
