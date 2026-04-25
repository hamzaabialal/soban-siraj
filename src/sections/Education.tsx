"use client";

import { profile } from "@/data/profile";
import Reveal from "@/components/Reveal";
import { GraduationCap, BriefcaseBusiness } from "lucide-react";

export default function Education() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <Reveal>
          <span className="eyebrow brackets">08 — background</span>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal>
            <div className="group relative overflow-hidden rounded-3xl border border-ink/12 bg-paper-soft p-8 sm:p-10 hover:border-ink/40 transition-all">
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper">
                  <GraduationCap size={20} strokeWidth={1.6} />
                </span>
                <span className="eyebrow">Education</span>
              </div>
              <h3 className="mt-8 font-display text-[28px] sm:text-[34px] leading-[1.1] tracking-tight">
                {profile.education.school}
              </h3>
              <p className="mt-3 text-[15px] text-ink-soft">
                {profile.education.degree}
              </p>
              <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.18em] text-clay">
                {profile.education.years}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="group relative overflow-hidden rounded-3xl border border-ink/12 bg-ink text-paper p-8 sm:p-10">
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-clay text-paper">
                  <BriefcaseBusiness size={20} strokeWidth={1.6} />
                </span>
                <span className="eyebrow text-paper/60">Experience</span>
              </div>
              <h3 className="mt-8 font-display text-[28px] sm:text-[34px] leading-[1.1] tracking-tight">
                {profile.experience.role}
                <br />
                <span className="italic font-light text-ochre">
                  @ {profile.experience.company}
                </span>
              </h3>
              <p className="mt-3 text-[15px] text-paper/70">
                {profile.experience.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
