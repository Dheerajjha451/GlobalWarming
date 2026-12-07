"use client";

import { useEffect, useRef } from "react";
import { Daylight } from "@/components/molecules/Daylight";

export function FooterShadow() {
  const layerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const layer = layerRef.current;
    const trigger = triggerRef.current;
    if (!layer || !trigger) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === trigger && entry.isIntersecting)
          layer.dataset.sunset = "playing";
        if (entry.target === layer && !entry.isIntersecting)
          delete layer.dataset.sunset;
      }
    });
    // Wait for the hillside to enter view, even when the mobile links fill most of the screen.
    observer.observe(layer);
    observer.observe(trigger);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="valley-evening" ref={layerRef} aria-hidden="true">
      <span ref={triggerRef} className="sunset-trigger" />
      <div className="dusk-landscape" />
      <div className="hillside-shadow" />
      <Daylight />
    </div>
  );
}
