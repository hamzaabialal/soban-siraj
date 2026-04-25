"use client";

import { profile, navLinks } from "@/data/profile";
import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () => {
      const now = new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTime(`${now} PKT`);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="border-t border-ink/15 bg-paper-deep/60">
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-8 px-6 sm:px-10 py-16">
        <div className="col-span-12 lg:col-span-5">
          <div className="font-display text-[40px] leading-[0.95] tracking-tight">
            {profile.firstName}
            <br />
            <span className="italic text-clay">{profile.lastName}.</span>
          </div>
          <p className="mt-4 max-w-sm text-[14px] text-ink-muted">
            {profile.title} · {profile.subtitle}
          </p>
        </div>

        <div className="col-span-6 lg:col-span-3">
          <span className="eyebrow">Navigate</span>
          <ul className="mt-4 flex flex-col gap-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="uline text-[15px]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-6 lg:col-span-4">
          <span className="eyebrow">Elsewhere</span>
          <ul className="mt-4 flex flex-col gap-2.5 text-[15px]">
            <li>
              <a
                className="uline"
                href={profile.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Upwork profile ↗
              </a>
            </li>
            <li>
              <a className="uline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="col-span-12 mt-6 flex items-center justify-between border-t border-ink/15 pt-6 text-[12px] text-ink-muted font-mono uppercase tracking-[0.16em]">
          <span>© {new Date().getFullYear()} {profile.displayName}</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-sage" />
            {time || "— : —"} · {profile.location}
          </span>
        </div>
      </div>
    </footer>
  );
}
