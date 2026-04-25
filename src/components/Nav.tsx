"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile, navLinks } from "@/data/profile";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex max-w-[1400px] items-center justify-between px-6 sm:px-10 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
        style={{
          backdropFilter: scrolled ? "blur(14px) saturate(140%)" : "none",
          backgroundColor: scrolled ? "rgba(245,239,230,0.78)" : "transparent",
          borderBottom: scrolled
            ? "1px solid rgba(31,26,28,0.10)"
            : "1px solid transparent",
        }}
      >
        <a
          href="#top"
          className="group flex items-center gap-3"
          data-cursor="top"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper font-display text-[18px] leading-none">
            <span className="-mt-px italic">M</span>
          </span>
          <span className="font-display text-[17px] tracking-tight">
            <span className="font-medium">{profile.firstName}</span>{" "}
            <span className="italic text-ink-muted">{profile.lastName}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="uline group relative text-[14px] text-ink-soft hover:text-ink"
            >
              <span className="text-clay font-mono text-[10px] mr-1.5 align-text-top">
                {String(navLinks.indexOf(l) + 1).padStart(2, "0")}
              </span>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            data-cursor="say hi"
            className="group relative inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] text-paper transition-transform hover:-translate-y-0.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sage" />
            Available now
          </a>
        </div>

        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden rounded-full border border-ink/15 p-2"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mx-6 mt-2 rounded-2xl border border-ink/10 bg-paper-soft p-6 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-paper"
              >
                Available now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
