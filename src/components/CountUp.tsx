"use client";

import NumberFlow from "@number-flow/react";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Animated number that rolls from 0 → `value` when scrolled into view,
 * powered by NumberFlow. Uses a manual viewport check (reliable for
 * above-the-fold elements, unlike whileInView).
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (reduce) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <span ref={ref} className={className}>
      <NumberFlow value={shown ? value : 0} prefix={prefix} suffix={suffix} />
    </span>
  );
}
