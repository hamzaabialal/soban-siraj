"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 22, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 220, damping: 22, mass: 0.6 });
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest(
        "a, button, [role='button'], [data-cursor]"
      ) as HTMLElement | null;
      if (interactive) {
        setHovering(true);
        setLabel(interactive.getAttribute("data-cursor") || "");
      } else {
        setHovering(false);
        setLabel("");
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      >
        <div
          className="rounded-full bg-paper transition-[width,height] duration-200"
          style={{
            width: hovering ? 6 : 4,
            height: hovering ? 6 : 4,
          }}
        />
      </motion.div>

      <motion.div
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[99]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            width: hovering ? 64 : 28,
            height: hovering ? 64 : 28,
            borderColor: hovering
              ? "rgba(198,93,46,0.95)"
              : "rgba(31,26,28,0.55)",
            backgroundColor: hovering
              ? "rgba(198,93,46,0.10)"
              : "rgba(0,0,0,0)",
          }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="flex items-center justify-center rounded-full border"
        >
          {label && (
            <span
              ref={labelRef}
              className="text-[10px] uppercase tracking-[0.18em] text-clay font-mono"
            >
              {label}
            </span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
