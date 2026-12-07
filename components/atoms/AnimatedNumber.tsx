"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

import NumberFlow from "@number-flow/react";
import { useEffect, useRef, useState } from "react";

export function AnimatedNumber({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element || reduced) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDisplay(0);
        frame = requestAnimationFrame(() =>
          requestAnimationFrame(() => setDisplay(value)),
        );
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, reduced]);

  return (
    <span ref={ref} aria-label={value.toFixed(2)}>
      <NumberFlow
        value={display}
        format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
        aria-hidden="true"
      />
    </span>
  );
}
