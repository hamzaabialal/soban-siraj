"use client";

import { profile } from "@/data/profile";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";

export default function Stats() {
  return (
    <section className="relative py-24 bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <Reveal>
          <span className="eyebrow text-paper/60">02 — by the numbers</span>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-y-14 gap-x-8 sm:grid-cols-4">
          <Stat
            label="Total jobs on Upwork"
            n={profile.stats.totalJobs}
            big
          />
          <Stat
            label="Hours billed"
            n={profile.stats.totalHours}
            format={(n) => n.toLocaleString("en-US")}
            big
          />
          <Stat
            label="Completed projects"
            n={profile.stats.completedJobs}
            big
          />
          <Stat
            label="Active right now"
            n={profile.stats.inProgress}
            big
            accent
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <SmallStat label="Average rating" value="5.0 / 5" />
          <SmallStat label="Job success" value="100%" />
          <SmallStat label="Response time" value="0–4 hrs" />
        </div>
      </div>
    </section>
  );
}

function Stat({
  n,
  label,
  format,
  big,
  accent,
}: {
  n: number;
  label: string;
  format?: (n: number) => string;
  big?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <span
        className={`font-display tnum ${big ? "text-[64px] sm:text-[80px]" : "text-5xl"} leading-[0.9] ${accent ? "text-ochre" : "text-paper"}`}
      >
        <Counter to={n} format={format} />
      </span>
      <span className="mt-3 text-[13px] uppercase tracking-[0.18em] text-paper/60 font-mono">
        {label}
      </span>
    </div>
  );
}

function SmallStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between border-t border-paper/15 pt-4">
      <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-paper/60">
        {label}
      </span>
      <span className="font-display text-2xl tnum">{value}</span>
    </div>
  );
}
