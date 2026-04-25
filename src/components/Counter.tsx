"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

type Props = {
  to: number;
  from?: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
  prefix?: string;
  suffix?: string;
};

export default function Counter({
  to,
  from = 0,
  duration = 1.6,
  format,
  className,
  prefix,
  suffix,
}: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const mv = useMotionValue(from);
  const spring = useSpring(mv, { stiffness: 50, damping: 18, mass: 1 });
  const [display, setDisplay] = useState<string>(
    format ? format(from) : String(from)
  );

  useEffect(() => {
    if (inView) {
      mv.set(to);
    }
  }, [inView, mv, to]);

  useEffect(() => {
    return spring.on("change", (v) => {
      const rounded = Math.round(v);
      setDisplay(format ? format(rounded) : rounded.toLocaleString("en-US"));
    });
  }, [spring, format]);

  // duration is approximated by spring; keep param for API symmetry
  void duration;

  return (
    <span ref={ref} className={`tnum ${className || ""}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
