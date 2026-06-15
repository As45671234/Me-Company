"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

export default function AnimatedCounter({ value, className = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayed, setDisplayed] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    const numMatch = value.match(/[\d\s]+/);
    if (!numMatch) {
      setDisplayed(value);
      return;
    }

    const rawNum = numMatch[0].replace(/\s/g, "");
    const target = parseInt(rawNum, 10);
    const suffix = value.slice(numMatch.index! + numMatch[0].length);
    const prefix = value.slice(0, numMatch.index);

    const duration = 1600;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(ease * target);
      const formatted = current.toLocaleString("ru-RU");
      setDisplayed(`${prefix}${formatted}${suffix}`);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [isInView, value]);

  return <span ref={ref} className={className}>{displayed}</span>;
}
