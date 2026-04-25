"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/profile";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Testimonials() {
  const reviews = projects.filter((p) => p.testimonial);
  const [i, setI] = useState(0);
  const r = reviews[i];

  return (
    <section id="testimonials" className="relative py-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="flex items-end justify-between gap-8 flex-wrap mb-14">
          <div>
            <Reveal>
              <span className="eyebrow brackets">07 — words from clients</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-[48px] leading-[1] tracking-tight sm:text-[68px]">
                <span className="italic font-light">Receipts.</span>
                <br />
                Not testimonials I wrote myself.
              </h2>
            </Reveal>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setI((i - 1 + reviews.length) % reviews.length)}
              data-cursor="prev"
              className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 hover:border-ink/60 transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="font-mono text-[12px] tnum text-ink-muted">
              {String(i + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}
            </span>
            <button
              onClick={() => setI((i + 1) % reviews.length)}
              data-cursor="next"
              className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 hover:border-ink/60 transition-colors"
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="relative grid grid-cols-12 gap-8 min-h-[420px]">
          <div className="col-span-12 lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-ink/12 bg-paper-soft p-8 sm:p-12"
              >
                <Quote
                  size={42}
                  className="text-clay"
                  strokeWidth={1}
                />
                <blockquote className="mt-6 font-display text-[22px] sm:text-[30px] leading-[1.35] tracking-tight text-ink">
                  &ldquo;{r.testimonial!.text}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center justify-between gap-4 flex-wrap pt-6 border-t border-ink/15">
                  <div>
                    <div className="font-display text-lg">{r.title}</div>
                    <div className="eyebrow mt-1">
                      {r.start}
                      {r.end ? ` — ${r.end}` : ""} · {r.earned}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={16}
                        className="fill-ochre stroke-ochre"
                      />
                    ))}
                    <span className="font-display tnum ml-2 text-lg">
                      5.0
                    </span>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="col-span-12 lg:col-span-3 flex flex-col gap-3">
            <span className="eyebrow">All reviews</span>
            <ul className="flex flex-col gap-2 max-h-[420px] overflow-y-auto pr-2">
              {reviews.map((rev, idx) => (
                <li key={rev.title}>
                  <button
                    onClick={() => setI(idx)}
                    className={`w-full text-left rounded-xl border px-4 py-3 transition-colors ${
                      idx === i
                        ? "border-ink/50 bg-ink text-paper"
                        : "border-ink/15 bg-paper-soft hover:border-ink/30"
                    }`}
                  >
                    <div
                      className={`font-display text-[15px] leading-[1.2] line-clamp-2 ${
                        idx === i ? "text-paper" : "text-ink"
                      }`}
                    >
                      {rev.title}
                    </div>
                    <div
                      className={`mt-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                        idx === i ? "text-paper/60" : "text-ink-muted"
                      }`}
                    >
                      {rev.earned}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
