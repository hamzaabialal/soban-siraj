"use client";

import { profile } from "@/data/profile";
import Marquee from "@/components/Marquee";

export default function ToolsMarquee() {
  return (
    <section className="relative border-y border-ink/10 bg-paper-soft/60 py-10 overflow-hidden">
      <div className="mb-5 px-6 sm:px-10 mx-auto max-w-[1400px] flex items-center justify-between">
        <span className="eyebrow">stack on hand</span>
        <span className="eyebrow">{profile.tools.length} tools</span>
      </div>
      <Marquee duration={48}>
        {profile.tools.map((t, i) => (
          <Item key={i} label={t} index={i} />
        ))}
      </Marquee>
    </section>
  );
}

function Item({ label, index }: { label: string; index: number }) {
  const accent = index % 4;
  const colorMap: Record<number, string> = {
    0: "text-ink",
    1: "text-clay",
    2: "text-sage",
    3: "text-ochre",
  };
  return (
    <div className="flex items-center gap-12">
      <span
        className={`font-display italic text-5xl sm:text-6xl tracking-tight ${colorMap[accent]}`}
      >
        {label}
      </span>
      <span className="text-clay/60 text-3xl">✺</span>
    </div>
  );
}
