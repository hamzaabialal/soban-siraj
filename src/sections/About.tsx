"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import Reveal, { RevealText } from "@/components/Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-x-8 gap-y-12 px-6 sm:px-10">
        <div className="col-span-12 lg:col-span-4">
          <Reveal>
            <span className="eyebrow brackets">01 — about</span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-[44px] leading-[1] tracking-tight sm:text-[56px]">
              <span className="block italic font-light">A short</span>
              <span className="block">
                <span className="marker">introduction</span>.
              </span>
            </h2>
          </Reveal>

          <motion.figure
            initial={{ opacity: 0, y: 24, rotate: -1.4 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1.4 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: 0, y: -4 }}
            className="mt-10 inline-block max-w-[280px] origin-bottom-left"
          >
            <div className="relative aspect-square w-[260px] overflow-hidden rounded-[22px] border border-ink/15 bg-paper-soft shadow-[0_30px_60px_-40px_rgba(31,26,28,0.55)]">
              <Image
                src={profile.avatar}
                alt={profile.displayName}
                fill
                sizes="(min-width: 1024px) 280px, 50vw"
                className="object-cover"
                priority
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 60%, rgba(31,26,28,0.18))",
                }}
              />
            </div>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              {profile.displayName} · {profile.location}
            </figcaption>
          </motion.figure>

          <Reveal delay={0.2}>
            <p className="mt-8 max-w-sm text-[15px] leading-[1.65] text-ink-soft">
              {profile.pitch}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-6 max-w-sm">
            <Field k="Based" v={profile.location} />
            <Field k="Languages" v={profile.language} />
            <Field k="Identity" v={profile.identity} />
            <Field k="Reply within" v={profile.responseTime} />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 lg:col-start-6 flex flex-col gap-8">
          <Reveal>
            <p className="font-display text-[28px] sm:text-[34px] leading-[1.2] tracking-tight">
              <RevealText
                text="I design and build end-to-end automations for businesses that have outgrown spreadsheets and duct-tape Zaps."
                stagger={0.04}
              />
            </p>
          </Reveal>

          {profile.bio.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="text-[16px] leading-[1.7] text-ink-soft max-w-2xl">
                {p}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.4}>
            <div className="mt-2 flex items-center gap-4">
              <span className="h-px w-10 bg-ink/30" />
              <span className="font-display italic text-clay text-lg">
                {profile.closer}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-t border-ink/15 pt-3">
      <div className="eyebrow">{k}</div>
      <div className="mt-1 text-[14px] text-ink">{v}</div>
    </div>
  );
}
