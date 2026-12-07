"use client";

import { useEffect, useRef } from "react";
import { GrassTuft } from "@/components/atoms/GrassTuft";
import { grassBend } from "@/lib/meadow-wind";
import { followPointer } from "@/lib/smooth-pointer";

const tuftCount = 32;

export function Grass() {
  const fieldRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    const tufts = field.querySelectorAll<HTMLElement>(".grass-hit-area");
    return followPointer(field, ({ x, width, strength, drift }) => {
      const radius = Math.min(185, Math.max(82, width * 0.16));
      tufts.forEach((tuft, i) => {
        const center = ((i + 0.5) * width) / tuftCount;
        const { angle, wave } = grassBend(center, x, radius, drift);
        tuft.style.setProperty("--bend", `${(angle * strength).toFixed(2)}deg`);
        tuft.style.setProperty("--wave", `${(wave * strength).toFixed(2)}deg`);
      });
    });
  }, []);
  return (
    <div className="meadow-grass" ref={fieldRef} aria-hidden="true">
      {Array.from({ length: tuftCount }, (_, i) => (
        <GrassTuft key={i} index={i} />
      ))}
    </div>
  );
}
