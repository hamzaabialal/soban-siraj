"use client";

import { profile } from "@/data/profile";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden py-32 bg-ink text-paper"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -bottom-40 h-[520px] w-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(198,93,46,0.32), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(212,163,62,0.22), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10">
        <Reveal>
          <span className="eyebrow text-paper/60">09 — get in touch</span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display text-[14vw] leading-[0.9] tracking-[-0.02em] sm:text-[10vw] lg:text-[8vw]">
            <span className="italic font-light text-paper/80">Got a system</span>
            <br />
            that <span className="text-ochre italic">should run itself?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-10 max-w-xl text-[16px] leading-[1.6] text-paper/70">
            Tell me what you&apos;re trying to automate and I&apos;ll send back a
            short, honest take on whether I&apos;m the right fit, what it would
            take, and roughly how long. Usually within {profile.responseTime}.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Magnetic>
            <a
              href={profile.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hire"
              className="group flex h-full flex-col justify-between rounded-3xl border border-paper/15 bg-paper/[0.04] p-7 hover:bg-paper/[0.08] hover:border-clay transition-all"
            >
              <div>
                <span className="eyebrow text-paper/60">Best way</span>
                <div className="mt-3 font-display text-3xl">Hire on Upwork</div>
                <p className="mt-2 text-[13px] text-paper/60">
                  Protected payments, milestone-based, fully tracked.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.16em] text-clay font-mono">
                Open profile <ArrowUpRight size={14} />
              </span>
            </a>
          </Magnetic>

          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              data-cursor="email"
              className="group flex h-full flex-col justify-between rounded-3xl border border-paper/15 bg-paper/[0.04] p-7 hover:bg-paper/[0.08] hover:border-ochre transition-all"
            >
              <div>
                <span className="eyebrow text-paper/60">Direct</span>
                <div className="mt-3 font-display text-3xl flex items-center gap-3">
                  <Mail size={26} strokeWidth={1.4} className="text-ochre" />
                  Email
                </div>
                <p className="mt-2 break-all text-[13px] text-paper/60">
                  {profile.email}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.16em] text-ochre font-mono">
                Send a brief <ArrowUpRight size={14} />
              </span>
            </a>
          </Magnetic>

          <div className="rounded-3xl border border-paper/15 bg-paper/[0.04] p-7 flex flex-col gap-4">
            <span className="eyebrow text-paper/60">At a glance</span>
            <div className="grid grid-cols-2 gap-y-3 text-[14px]">
              <span className="text-paper/60">Rate</span>
              <span className="text-right font-display">{profile.hourlyRate}</span>
              <span className="text-paper/60">Avail.</span>
              <span className="text-right font-display">{profile.availability}</span>
              <span className="text-paper/60">Reply</span>
              <span className="text-right font-display">{profile.responseTime}</span>
              <span className="text-paper/60">Lang.</span>
              <span className="text-right font-display">English</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
