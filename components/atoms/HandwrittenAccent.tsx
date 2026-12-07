"use client";

import { useEffect, useRef, useState } from "react";
import { TegakiRenderer } from "tegaki";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import bundle from "@/lib/tegaki-roboto/bundle";

const phrase = "Every fraction matters.";

export function HandwrittenAccent() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="handwritten-accent" ref={ref}>
      {visible && !reduced ? (
        <TegakiRenderer
          font={bundle}
          reducedMotion="never"
          time={{ mode: "uncontrolled", speed: 1.5, loop: true }}
          timing={{ glyphGap: 0.02, wordGap: 0.2 }}
        >
          {phrase}
        </TegakiRenderer>
      ) : (
        phrase
      )}
    </div>
  );
}
